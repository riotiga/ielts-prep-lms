// Complete IELTS Writing Student Module (Chapters 1–9, including Writing Toolkit Parts 1–3)
window.IELTS_WRITING_MODULE = {
  id: "writing",
  title: "IELTS Writing Preparation",
  subtitle: "Academic & General Training • 9 Open-Access Chapters + AI Practice Studio",
  chapters: [
    {
      id: "ch1",
      number: 1,
      title: "Introduction to the IELTS Writing Test",
      tagline: "Understand the structure, timing, scoring weight, computer-delivered layout, and task types of IELTS Writing.",
      estimatedMinutes: 10,
      type: "lesson"
    },
    {
      id: "ch2",
      number: 2,
      title: "IELTS Writing Assessment Criteria",
      tagline: "Discover how examiners evaluate your Task 1 and Task 2 scripts across the 9-band scale.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "wt1",
      number: 3,
      title: "Writing Task 1: Visuals, Do's & Don'ts & Language Toolkits",
      tagline: "Master all 7 visual types, 4-paragraph blueprint, 14 Do's & 14 Don'ts, plus Comparison, Trend, Process, and Map toolkits.",
      estimatedMinutes: 25,
      type: "lesson"
    },
    {
      id: "wt2",
      number: 4,
      title: "Writing Task 2: Essay Types, Idea Frameworks & Do's/Don'ts",
      tagline: "Learn all 5 essay types, 3 idea-development frameworks (PEEL, Why/How/So What, Multi-Perspective), and 16 Do's & 15 Don'ts.",
      estimatedMinutes: 20,
      type: "lesson"
    },
    {
      id: "ch3",
      number: 5,
      title: "Understanding Writing Prompts",
      tagline: "Learn how to decode Task 1 visuals and Task 2 essay questions accurately before you start writing.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "ch4",
      number: 6,
      title: "Common Pitfalls (Atypical Scripts) to Avoid",
      tagline: "Recognise the 11 negative features that can cap your band score—and learn exactly how to avoid them.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "ch5",
      number: 7,
      title: "Steps in IELTS Writing (7-Step Framework)",
      tagline: "Follow seven practical steps—illustrated with a colour-coded Task 2 model essay—to maximise your score.",
      estimatedMinutes: 20,
      type: "lesson"
    },
    {
      id: "wt3",
      number: 8,
      title: "General Academic Writing Mastery & Five Golden Rules",
      tagline: "Audit your style, paragraph clarity, linking words, grammar range, collocations, and evidence discipline with the Five Golden Rules.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "ch6",
      number: 9,
      title: "IELTS Writing Practice Bank & AI Examiner",
      tagline: "Practise with 10 authentic exam tasks (5 Task 1 & 5 Task 2) with timer, live word counter, and AI Band Descriptor feedback.",
      estimatedMinutes: 60,
      type: "practice"
    }
  ],
  practiceTasks: [
    {
      id: "t1-p1",
      taskNumber: 1,
      badge: "ACADEMIC • DATA TABLE",
      title: "UK GP Appointment Attendance (Jan 2020)",
      timeMinutes: 20,
      minWords: 150,
      prompt: "The table below shows General Practice (GP) appointment attendance in the United Kingdom over six days in January 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      planningFocus: "Contrast weekend volume (Sunday) with weekday demand (Monday–Friday), and highlight how stable attendance percentages remained despite falling daily totals.",
      visualType: "table",
      caption: "Table 6.1: UK General Practice (GP) appointment attendance across six days in January 2020",
      table: {
        headers: ["Day (January 2020)", "Total Appointments", "Appointments Attended (%)", "Appointments Missed (%)"],
        rows: [
          ["Sunday 5th", "5,710", "87%", "6%"],
          ["Monday 6th", "1,385,000", "91%", "4%"],
          ["Tuesday 7th", "1,277,000", "90%", "5%"],
          ["Wednesday 8th", "1,203,000", "90%", "4%"],
          ["Thursday 9th", "1,189,000", "90%", "3%"],
          ["Friday 10th", "1,173,000", "91%", "5%"]
        ]
      }
    },
    {
      id: "t1-p2",
      taskNumber: 1,
      badge: "ACADEMIC • COMPARATIVE TABLE",
      title: "Underground Railway Systems in Six Cities",
      timeMinutes: 20,
      minWords: 150,
      prompt: "The table below gives information about the underground railway systems in six cities.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      planningFocus: "Group the three older, larger networks (London, Paris, Tokyo) versus the three newer, smaller systems (Washington DC, Kyoto, Los Angeles).",
      visualType: "table",
      caption: "Table 6.2: Opening dates, route lengths, and annual ridership of underground railway systems in six cities",
      table: {
        headers: ["City", "Date Opened", "Kilometres of Route", "Passengers per Year (millions)"],
        rows: [
          ["London", "1863", "394", "775"],
          ["Paris", "1900", "199", "1,191"],
          ["Tokyo", "1927", "155", "1,927"],
          ["Washington DC", "1976", "126", "144"],
          ["Kyoto", "1981", "11", "45"],
          ["Los Angeles", "2001", "28", "50"]
        ]
      }
    },
    {
      id: "t1-p3",
      taskNumber: 1,
      badge: "ACADEMIC • GROUPED BAR CHART",
      title: "Consumer Spending in Five Countries (2002)",
      timeMinutes: 20,
      minWords: 150,
      prompt: "The chart below gives information on consumer spending on different items in five different countries in 2002.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      planningFocus: "Compare the dominant category (Food/Drink/Tobacco) against the smallest (Leisure/Education) across all five countries, noting peaks in Turkey and Italy.",
      visualType: "image",
      image: "assets/image7.png",
      caption: "Figure 6.1: Percentage of national consumer expenditure across three categories in five countries (2002)"
    },
    {
      id: "t1-p4",
      taskNumber: 1,
      badge: "ACADEMIC • DEMOGRAPHIC TABLE",
      title: "Families Living in Poverty in Australia (1999)",
      timeMinutes: 20,
      minWords: 150,
      prompt: "The table below shows the proportion of different categories of families living in poverty in Australia in 1999.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      planningFocus: "Distinguish between the highest percentages (sole parents at 21% and single people without children at 19%) and the largest total number (couples with children at 933,000).",
      visualType: "table",
      caption: "Table 6.3: Australian households living in poverty by family category (1999)",
      table: {
        headers: ["Household Type", "Proportion (%) Living in Poverty", "Number of People / Households"],
        rows: [
          ["Single aged person", "6%", "54,000"],
          ["Aged couple", "4%", "48,000"],
          ["Single, no children", "19%", "359,000"],
          ["Couple, no children", "7%", "211,000"],
          ["Sole parent", "21%", "232,000"],
          ["Couple with children", "12%", "933,000"],
          ["All households (Total)", "11%", "1,837,000"]
        ]
      }
    },
    {
      id: "t1-p5",
      taskNumber: 1,
      badge: "GENERAL TRAINING • FORMAL LETTER",
      title: "Hotel Room Service Complaint Letter",
      timeMinutes: 20,
      minWords: 150,
      prompt: "You recently stayed at a hotel and experienced several problems with the room service during your stay.\n\nWrite a letter to the hotel manager. In your letter:\n• describe the problems you faced with the room service;\n• explain how the staff reacted when you complained;\n• state what compensation or action you expect from the management.\n\nYou do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
      planningFocus: "Maintain a polite yet firm formal tone throughout ('Dear Sir or Madam,' ... 'Yours faithfully,') and dedicate clear, well-developed sentences to all three bullet points.",
      visualType: "none"
    },
    {
      id: "t2-p1",
      taskNumber: 2,
      badge: "OPINION • AGREE OR DISAGREE",
      title: "Compulsory Unpaid Community Service",
      timeMinutes: 40,
      minWords: 250,
      prompt: "Some people believe that unpaid community service should be a compulsory part of high school programmes (for example working for a charity, improving the neighbourhood, or teaching sports to younger children).\n\nTo what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
      planningFocus: "State your extent of agreement clearly in the introduction (fully agree, fully disagree, or partially agree) and maintain that exact stance through to your conclusion.",
      visualType: "none"
    },
    {
      id: "t2-p2",
      taskNumber: 2,
      badge: "DISCUSSION • BOTH VIEWS & OPINION",
      title: "International News as a School Subject",
      timeMinutes: 40,
      minWords: 250,
      prompt: "Some people think that secondary school children should study international news as a school subject. Others think that it is a waste of time.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
      planningFocus: "Make sure you cover all three required parts: why some support studying international news, why others see it as a waste of time, and your own clear opinion.",
      visualType: "none"
    },
    {
      id: "t2-p3",
      taskNumber: 2,
      badge: "ADVANTAGES & DISADVANTAGES",
      title: "Living in a Large Modern City",
      timeMinutes: 40,
      minWords: 250,
      prompt: "More and more people are moving to big cities in search of a better life, but city life can be extremely difficult.\n\nWhat are the advantages and disadvantages of living in a large modern city?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
      planningFocus: "Present balanced, well-extended paragraphs covering both concrete advantages (career, education, healthcare) and clear disadvantages (cost of living, congestion, stress).",
      visualType: "none"
    },
    {
      id: "t2-p4",
      taskNumber: 2,
      badge: "CAUSES & SOLUTIONS",
      title: "Childhood Overweight & Unhealthy Lifestyles",
      timeMinutes: 40,
      minWords: 250,
      prompt: "In many countries, children are becoming overweight and unhealthy.\n\nWhat do you think are the causes of this problem? What measures can be taken to solve it?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
      planningFocus: "Notice the plural nouns 'causes' and 'measures'—develop at least two distinct causes in Body 1 and two practical solutions (linking parents, schools, or governments) in Body 2.",
      visualType: "none"
    },
    {
      id: "t2-p5",
      taskNumber: 2,
      badge: "TWO-PART DIRECT QUESTION",
      title: "Technology & Human Relationships",
      timeMinutes: 40,
      minWords: 250,
      prompt: "Nowadays the way many people interact with each other has changed because of technology.\n\nIn what ways has technology affected the types of relationships people make? Is this a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
      planningFocus: "Answer both questions directly: explain specific ways technology reshapes friendships/family/work ties first, then evaluate clearly whether the overall shift is positive or negative.",
      visualType: "none"
    }
  ]
};
