"""IELTS Preparation LMS — Zero-Dependency Python 3.12 Backend Server (HTTP + SQLite)."""

import hashlib
import json
import mimetypes
import os
import secrets
import sqlite3
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

from band_rubric import PRACTICE_TASKS
from evaluator import evaluate_writing

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
DB_PATH = os.environ.get("DB_PATH", os.path.join(BASE_DIR, "lms_data.db"))

WRITING_CHAPTER_ORDER = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6"]


def utc_now():
    return datetime.now(timezone.utc).isoformat()


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            target_band REAL DEFAULT 7.5,
            password_hash TEXT NOT NULL,
            salt TEXT NOT NULL,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            user_id INTEGER NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS chapter_progress (
            user_id INTEGER NOT NULL,
            module_id TEXT NOT NULL,
            chapter_id TEXT NOT NULL,
            completed_at TEXT NOT NULL,
            PRIMARY KEY (user_id, module_id, chapter_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            module_id TEXT NOT NULL,
            task_id TEXT NOT NULL,
            task_number INTEGER NOT NULL,
            task_title TEXT NOT NULL,
            essay_text TEXT NOT NULL,
            word_count INTEGER NOT NULL,
            duration_seconds INTEGER DEFAULT 0,
            overall_band REAL NOT NULL,
            c1_code TEXT NOT NULL,
            c1_band INTEGER NOT NULL,
            cc_band INTEGER NOT NULL,
            lr_band INTEGER NOT NULL,
            gra_band INTEGER NOT NULL,
            evaluator_mode TEXT NOT NULL,
            feedback_json TEXT NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
        """
    )
    conn.commit()
    conn.close()


def hash_password(password, salt=None):
    if salt is None:
        salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000)
    return dk.hex(), salt


def get_user_progress_payload(conn, user_id):
    cur = conn.cursor()
    cur.execute(
        "SELECT chapter_id, completed_at FROM chapter_progress WHERE user_id = ? AND module_id = 'writing'",
        (user_id,),
    )
    completed_map = {row["chapter_id"]: row["completed_at"] for row in cur.fetchall()}

    # Compute unlocked chapters sequentially
    unlocked = []
    for idx, ch_id in enumerate(WRITING_CHAPTER_ORDER):
        if idx == 0 or WRITING_CHAPTER_ORDER[idx - 1] in completed_map:
            unlocked.append(ch_id)

    cur.execute(
        """
        SELECT id, task_id, task_number, task_title, word_count, duration_seconds,
               overall_band, c1_code, c1_band, cc_band, lr_band, gra_band,
               evaluator_mode, feedback_json, created_at, essay_text
        FROM submissions
        WHERE user_id = ? AND module_id = 'writing'
        ORDER BY id DESC
        """,
        (user_id,),
    )
    submissions = []
    for row in cur.fetchall():
        submissions.append({
            "id": row["id"],
            "task_id": row["task_id"],
            "task_number": row["task_number"],
            "task_title": row["task_title"],
            "word_count": row["word_count"],
            "duration_seconds": row["duration_seconds"],
            "overall_band": row["overall_band"],
            "c1_code": row["c1_code"],
            "c1_band": row["c1_band"],
            "cc_band": row["cc_band"],
            "lr_band": row["lr_band"],
            "gra_band": row["gra_band"],
            "evaluator_mode": row["evaluator_mode"],
            "feedback": json.loads(row["feedback_json"]),
            "essay_text": row["essay_text"],
            "created_at": row["created_at"],
        })

    # Analytics summary
    if submissions:
        avg_overall = round(sum(s["overall_band"] for s in submissions) / len(submissions), 2)
        best_overall = max(s["overall_band"] for s in submissions)
        avg_c1 = round(sum(s["c1_band"] for s in submissions) / len(submissions), 1)
        avg_cc = round(sum(s["cc_band"] for s in submissions) / len(submissions), 1)
        avg_lr = round(sum(s["lr_band"] for s in submissions) / len(submissions), 1)
        avg_gra = round(sum(s["gra_band"] for s in submissions) / len(submissions), 1)
        unique_tasks_done = len({s["task_id"] for s in submissions})
    else:
        avg_overall = 0
        best_overall = 0
        avg_c1 = avg_cc = avg_lr = avg_gra = 0
        unique_tasks_done = 0

    return {
        "modules": {
            "writing": {
                "completed_chapters": list(completed_map.keys()),
                "completed_timestamps": completed_map,
                "unlocked_chapters": unlocked,
                "total_chapters": len(WRITING_CHAPTER_ORDER),
                "completion_percent": round((len(completed_map) / len(WRITING_CHAPTER_ORDER)) * 100),
            },
            "speaking": {
                "status": "coming_soon",
                "completed_chapters": [],
                "unlocked_chapters": [],
                "total_chapters": 0,
                "completion_percent": 0,
            },
        },
        "stats": {
            "total_submissions": len(submissions),
            "unique_tasks_completed": unique_tasks_done,
            "total_practice_tasks": len(PRACTICE_TASKS),
            "avg_overall_band": avg_overall,
            "best_overall_band": best_overall,
            "criteria_averages": {
                "TA_TR": avg_c1,
                "CC": avg_cc,
                "LR": avg_lr,
                "GRA": avg_gra,
            },
        },
        "submissions": submissions,
        "server_gemini_configured": bool(os.environ.get("GEMINI_API_KEY", "").strip()),
    }


class LMSHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        # Clean concise server logs
        print(f"[LMS] {self.address_string()} - {format % args}")

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def _get_auth_user(self, conn):
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        token = auth[7:].strip()
        if not token:
            return None
        cur = conn.cursor()
        cur.execute(
            """
            SELECT u.id, u.username, u.full_name, u.target_band, u.created_at
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token = ?
            """,
            (token,),
        )
        row = cur.fetchone()
        return dict(row) if row else None

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path.startswith("/api/"):
            conn = get_db()
            try:
                if path == "/api/auth/me":
                    user = self._get_auth_user(conn)
                    if not user:
                        return self._send_json(401, {"error": "Not authenticated"})
                    return self._send_json(200, {"user": user})

                if path == "/api/progress":
                    user = self._get_auth_user(conn)
                    if not user:
                        return self._send_json(401, {"error": "Not authenticated"})
                    payload = get_user_progress_payload(conn, user["id"])
                    payload["user"] = user
                    return self._send_json(200, payload)

                if path == "/api/health":
                    return self._send_json(200, {"status": "ok", "time": utc_now()})

                return self._send_json(404, {"error": "API endpoint not found"})
            finally:
                conn.close()

        # Static file serving
        rel = path.lstrip("/") or "index.html"
        safe_path = os.path.normpath(os.path.join(PUBLIC_DIR, rel))
        if not safe_path.startswith(PUBLIC_DIR) or not os.path.isfile(safe_path):
            safe_path = os.path.join(PUBLIC_DIR, "index.html")

        mime, _ = mimetypes.guess_type(safe_path)
        if not mime:
            mime = "application/octet-stream"
        with open(safe_path, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if not path.startswith("/api/"):
            return self._send_json(404, {"error": "Not found"})

        try:
            body = self._read_json()
        except Exception:
            return self._send_json(400, {"error": "Invalid JSON body"})

        conn = get_db()
        try:
            if path == "/api/auth/register":
                username = str(body.get("username", "")).strip().lower()
                full_name = str(body.get("full_name", "")).strip()
                password = str(body.get("password", ""))
                target_band = float(body.get("target_band", 7.5))

                if len(username) < 3 or not username.replace("_", "").replace(".", "").isalnum():
                    return self._send_json(400, {"error": "Username minimal 3 karakter (huruf, angka, titik, atau underscore)."})
                if len(full_name) < 2:
                    return self._send_json(400, {"error": "Nama lengkap minimal 2 karakter."})
                if len(password) < 4:
                    return self._send_json(400, {"error": "Password minimal 4 karakter."})

                pw_hash, salt = hash_password(password)
                cur = conn.cursor()
                try:
                    cur.execute(
                        "INSERT INTO users (username, full_name, target_band, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                        (username, full_name, target_band, pw_hash, salt, utc_now()),
                    )
                    user_id = cur.lastrowid
                    token = secrets.token_urlsafe(32)
                    cur.execute(
                        "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                        (token, user_id, utc_now()),
                    )
                    conn.commit()
                except sqlite3.IntegrityError:
                    return self._send_json(409, {"error": "Username sudah terdaftar. Silakan pilih username lain atau login."})

                user = {"id": user_id, "username": username, "full_name": full_name, "target_band": target_band}
                return self._send_json(201, {"token": token, "user": user})

            if path == "/api/auth/login":
                username = str(body.get("username", "")).strip().lower()
                password = str(body.get("password", ""))
                cur = conn.cursor()
                cur.execute("SELECT * FROM users WHERE username = ?", (username,))
                row = cur.fetchone()
                if not row:
                    return self._send_json(401, {"error": "Username atau password salah."})
                pw_hash, _ = hash_password(password, row["salt"])
                if not secrets.compare_digest(pw_hash, row["password_hash"]):
                    return self._send_json(401, {"error": "Username atau password salah."})

                token = secrets.token_urlsafe(32)
                cur.execute(
                    "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                    (token, row["id"], utc_now()),
                )
                conn.commit()
                user = {
                    "id": row["id"],
                    "username": row["username"],
                    "full_name": row["full_name"],
                    "target_band": row["target_band"],
                }
                return self._send_json(200, {"token": token, "user": user})

            if path == "/api/auth/logout":
                auth = self.headers.get("Authorization", "")
                if auth.startswith("Bearer "):
                    token = auth[7:].strip()
                    conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
                    conn.commit()
                return self._send_json(200, {"ok": True})

            # Authenticated endpoints below
            user = self._get_auth_user(conn)
            if not user:
                return self._send_json(401, {"error": "Sesi habis. Silakan login kembali."})

            if path == "/api/progress/complete":
                module_id = str(body.get("module_id", "writing"))
                chapter_id = str(body.get("chapter_id", ""))
                if module_id != "writing" or chapter_id not in WRITING_CHAPTER_ORDER:
                    return self._send_json(400, {"error": "Invalid chapter."})

                idx = WRITING_CHAPTER_ORDER.index(chapter_id)
                if idx > 0:
                    prev_id = WRITING_CHAPTER_ORDER[idx - 1]
                    cur = conn.cursor()
                    cur.execute(
                        "SELECT 1 FROM chapter_progress WHERE user_id = ? AND module_id = 'writing' AND chapter_id = ?",
                        (user["id"], prev_id),
                    )
                    if not cur.fetchone():
                        return self._send_json(403, {"error": "Selesaikan bab sebelumnya terlebih dahulu sebelum melanjutkan."})

                conn.execute(
                    "INSERT OR IGNORE INTO chapter_progress (user_id, module_id, chapter_id, completed_at) VALUES (?, ?, ?, ?)",
                    (user["id"], module_id, chapter_id, utc_now()),
                )
                conn.commit()
                payload = get_user_progress_payload(conn, user["id"])
                return self._send_json(200, payload)

            if path == "/api/practice/submit":
                task_id = str(body.get("task_id", ""))
                essay_text = str(body.get("essay_text", "")).strip()
                duration_seconds = int(body.get("duration_seconds", 0))
                api_key = str(body.get("gemini_api_key", "")).strip() or None

                if task_id not in PRACTICE_TASKS:
                    return self._send_json(400, {"error": "Soal latihan tidak ditemukan."})
                if not essay_text:
                    return self._send_json(400, {"error": "Tuliskan jawaban Anda terlebih dahulu sebelum submit."})

                # Enforce Chapter 5 completed (Chapter 6 unlocked)
                cur = conn.cursor()
                cur.execute(
                    "SELECT 1 FROM chapter_progress WHERE user_id = ? AND module_id = 'writing' AND chapter_id = 'ch5'",
                    (user["id"],),
                )
                if not cur.fetchone():
                    return self._send_json(403, {"error": "Selesaikan Chapter 1–5 terlebih dahulu untuk membuka Chapter 6 Practice Bank."})

                task_meta = PRACTICE_TASKS[task_id]
                feedback = evaluate_writing(task_id, essay_text, api_key=api_key)

                c_map = {c["key"]: c["band"] for c in feedback["criteria"]}
                c1_code = "TA" if task_meta["task_number"] == 1 else "TR"
                c1_band = c_map.get(c1_code, 5)
                cc_band = c_map.get("CC", 5)
                lr_band = c_map.get("LR", 5)
                gra_band = c_map.get("GRA", 5)

                cur.execute(
                    """
                    INSERT INTO submissions (
                        user_id, module_id, task_id, task_number, task_title, essay_text,
                        word_count, duration_seconds, overall_band, c1_code, c1_band,
                        cc_band, lr_band, gra_band, evaluator_mode, feedback_json, created_at
                    ) VALUES (?, 'writing', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        user["id"],
                        task_id,
                        task_meta["task_number"],
                        task_meta["title"],
                        essay_text,
                        feedback["word_count"],
                        duration_seconds,
                        feedback["overall_band"],
                        c1_code,
                        c1_band,
                        cc_band,
                        lr_band,
                        gra_band,
                        feedback["evaluator_mode"],
                        json.dumps(feedback),
                        utc_now(),
                    ),
                )
                submission_id = cur.lastrowid

                # Auto-mark Chapter 6 completed upon first practice submission
                conn.execute(
                    "INSERT OR IGNORE INTO chapter_progress (user_id, module_id, chapter_id, completed_at) VALUES (?, 'writing', 'ch6', ?)",
                    (user["id"], utc_now()),
                )
                conn.commit()

                progress = get_user_progress_payload(conn, user["id"])
                return self._send_json(200, {
                    "submission_id": submission_id,
                    "feedback": feedback,
                    "progress": progress,
                })

            return self._send_json(404, {"error": "API endpoint not found"})
        finally:
            conn.close()


def run_server(host="0.0.0.0", port=8765):
    init_db()
    server = ThreadingHTTPServer((host, port), LMSHandler)
    print(f"IELTS Preparation LMS running at http://{host}:{port}")
    server.serve_forever()


if __name__ == "__main__":
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8765"))
    run_server(host, port)
