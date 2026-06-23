/* ============================================================
   DATA.JS — THIS IS THE ONLY FILE YOU NEED TO EDIT
   ============================================================
   Everything on the website -- every idea card, every guide --
   is generated from the IDEAS list below. To add a new idea,
   copy one of the { ... } blocks and change the values.
   To remove an idea, delete its whole { ... } block (and its
   comma). Don't worry about breaking the design -- the layout,
   colors, and the full launch guide are all built automatically
   from these fields.

   FIELD GUIDE:
   id        - unique number, never repeat it
   emoji     - one emoji shown in the card
   cat       - one of: ai-skills, career, study, finance,
               social, bundle, exam, unique
   timeline  - one of: 2025, 2026, Future
   title     - product name
   desc      - 1-2 sentence description
   price     - selling price in rupees (number, no symbol)
   earnMin   - low end of monthly earning estimate (number)
   earnMax   - high end of monthly earning estimate (number)
   diff      - Easy or Medium
   diffPct   - how full the difficulty bar looks, 0-100 (number)
   tools     - array of tool names used to build/sell it
   highlight - short badge text shown on the card (optional)
   ============================================================ */

const IDEAS = [
  {
    "id": 1,
    "emoji": "🤖",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "Student AI Prompt Bible",
    "desc": "200 hand-tested prompts for studying, assignments, presentations and research. One for every student situation.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 45000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Gumroad",
      "Canva"
    ],
    "highlight": "Best Seller"
  },
  {
    "id": 2,
    "emoji": "🎓",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "ChatGPT for College Life",
    "desc": "Complete guide on using AI ethically for better grades, faster research and smarter studying in Indian colleges.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 3,
    "emoji": "📝",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "AI Assignment Toolkit",
    "desc": "Legal, ethical ways to use AI for better assignments. Includes prompt templates for every subject type.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 30000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "ChatGPT",
      "Canva"
    ],
    "highlight": "Viral Potential"
  },
  {
    "id": 4,
    "emoji": "🛠️",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "Free AI Tools Stack for Students",
    "desc": "Curated list of 100 free AI tools with use-cases for students. Updated monthly. Zero cost to create.",
    "price": 49,
    "earnMin": 8000,
    "earnMax": 25000,
    "diff": "Easy",
    "diffPct": 10,
    "tools": [
      "Claude",
      "Notion",
      "Gumroad"
    ],
    "highlight": "Quick Win"
  },
  {
    "id": 5,
    "emoji": "📅",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "AI Study Planner Notion Pack",
    "desc": "Notion dashboard template with built-in AI prompt shortcuts for planning, tracking and reviewing study sessions.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Notion",
      "Gumroad"
    ],
    "highlight": "Trending"
  },
  {
    "id": 6,
    "emoji": "📄",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "AI Resume Builder Kit",
    "desc": "Prompt templates plus ATS-friendly resume format. Student fills their details, AI builds the perfect resume.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 7,
    "emoji": "🔍",
    "cat": "ai-skills",
    "timeline": "2026",
    "title": "AI Internship Seeker Pack",
    "desc": "Use AI to find, research and apply for internships 10x faster. Includes email templates and follow-up scripts.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "ChatGPT",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 8,
    "emoji": "⚙️",
    "cat": "ai-skills",
    "timeline": "2025",
    "title": "Engineering Student Prompt Pack",
    "desc": "200 prompts specifically for CSE, ECE and Mechanical students. Covers coding, circuits, assignments and viva prep.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 30000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Niche Win"
  },
  {
    "id": 9,
    "emoji": "📬",
    "cat": "career",
    "timeline": "2025",
    "title": "Internship Application Mega Pack",
    "desc": "20 cover letter templates, follow-up emails and LinkedIn message scripts. Ready to personalise and send.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 45000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Best Seller"
  },
  {
    "id": 10,
    "emoji": "💼",
    "cat": "career",
    "timeline": "2025",
    "title": "LinkedIn Profile Blueprint 2025",
    "desc": "Step-by-step guide to build a LinkedIn that gets recruiters messaging you. Includes headline formulas and templates.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Evergreen"
  },
  {
    "id": 11,
    "emoji": "🎯",
    "cat": "career",
    "timeline": "2025",
    "title": "Fresher Interview Bible",
    "desc": "200 most-asked interview questions with model answers for top Indian companies. Covers HR and technical rounds.",
    "price": 149,
    "earnMin": 18000,
    "earnMax": 50000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Volume"
  },
  {
    "id": 12,
    "emoji": "📋",
    "cat": "career",
    "timeline": "2025",
    "title": "ATS Resume Template Pack",
    "desc": "10 ATS-optimised resume templates for different fields. Guaranteed to pass automated screening systems.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 38000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Canva",
      "Claude",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 13,
    "emoji": "💰",
    "cat": "career",
    "timeline": "2025",
    "title": "Salary Negotiation Script Pack",
    "desc": "Exact word-for-word scripts to negotiate your first salary with confidence. Covers email and in-person scenarios.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 30000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Gumroad"
    ],
    "highlight": "Unique"
  },
  {
    "id": 14,
    "emoji": "🏆",
    "cat": "career",
    "timeline": "2025",
    "title": "Campus Placement Cracker Guide",
    "desc": "Complete playbook for on-campus placements. Aptitude prep, coding rounds, group discussions and HR rounds.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 45000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Mass Market"
  },
  {
    "id": 15,
    "emoji": "📧",
    "cat": "career",
    "timeline": "2026",
    "title": "Cold Email Blueprint for Students",
    "desc": "How to email working professionals, CEOs and recruiters and actually get replies. Includes 30 proven templates.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 28000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 16,
    "emoji": "🧭",
    "cat": "career",
    "timeline": "2025",
    "title": "First Job Survival Guide",
    "desc": "Everything no one tells you about your first corporate job in India. Workplace dynamics, politics and growth hacks.",
    "price": 149,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Viral Potential"
  },
  {
    "id": 17,
    "emoji": "🗣️",
    "cat": "career",
    "timeline": "2025",
    "title": "Group Discussion Master Guide",
    "desc": "Topics, frameworks and confidence scripts for GD rounds. Covers 50 most common GD topics with talking points.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 28000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Niche"
  },
  {
    "id": 18,
    "emoji": "✉️",
    "cat": "career",
    "timeline": "2025",
    "title": "Professional Email Templates Pack",
    "desc": "40 email templates for every workplace situation. From applying to internships to following up with professors.",
    "price": 49,
    "earnMin": 8000,
    "earnMax": 22000,
    "diff": "Easy",
    "diffPct": 10,
    "tools": [
      "Claude",
      "Gumroad"
    ],
    "highlight": "Quick Win"
  },
  {
    "id": 19,
    "emoji": "🖥️",
    "cat": "study",
    "timeline": "2025",
    "title": "College Productivity OS (Notion)",
    "desc": "Complete Notion dashboard for managing college life. Tracks assignments, exams, goals, habits and notes in one place.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 45000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Notion",
      "Claude",
      "Gumroad"
    ],
    "highlight": "Best Seller"
  },
  {
    "id": 20,
    "emoji": "📆",
    "cat": "study",
    "timeline": "2025",
    "title": "90-Day Study System",
    "desc": "Proven study planning system with daily, weekly and monthly frameworks. Designed for Indian competitive exams.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Canva",
      "Claude",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 21,
    "emoji": "🧨",
    "cat": "study",
    "timeline": "2025",
    "title": "Exam Week Survival Pack",
    "desc": "Last-minute study guides, cheat-sheet templates and memory frameworks for when exams are in 7 days.",
    "price": 49,
    "earnMin": 8000,
    "earnMax": 24000,
    "diff": "Easy",
    "diffPct": 10,
    "tools": [
      "Canva",
      "Claude",
      "Gumroad"
    ],
    "highlight": "Quick Win"
  },
  {
    "id": 22,
    "emoji": "✏️",
    "cat": "study",
    "timeline": "2025",
    "title": "Note-Taking Mastery Kit",
    "desc": "Cornell, Zettelkasten and AI-enhanced note-taking templates. Includes Notion and printable PDF versions.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 28000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Notion",
      "Claude",
      "Canva"
    ],
    "highlight": "Evergreen"
  },
  {
    "id": 23,
    "emoji": "🗓️",
    "cat": "study",
    "timeline": "2025",
    "title": "Semester Planner Bundle",
    "desc": "Full-semester digital planner with weekly schedules, exam countdowns and assignment trackers. GoodNotes ready.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 28000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Canva",
      "Claude",
      "Gumroad"
    ],
    "highlight": "Trending"
  },
  {
    "id": 24,
    "emoji": "🧠",
    "cat": "study",
    "timeline": "2025",
    "title": "Focus System for Students",
    "desc": "Science-backed study methods PDF with Pomodoro templates, environment guides and distraction-blocking strategies.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 25000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Unique"
  },
  {
    "id": 25,
    "emoji": "📵",
    "cat": "study",
    "timeline": "2025",
    "title": "Anti-Distraction Blueprint",
    "desc": "Practical guide to eliminating phone addiction and social media distraction. Includes daily challenge templates.",
    "price": 49,
    "earnMin": 8000,
    "earnMax": 20000,
    "diff": "Easy",
    "diffPct": 10,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Viral"
  },
  {
    "id": 26,
    "emoji": "💸",
    "cat": "finance",
    "timeline": "2025",
    "title": "Student Money Management Guide",
    "desc": "How to manage ₹5,000-10,000 pocket money smartly. Budgeting templates plus habit tracker included.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 32000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 27,
    "emoji": "💵",
    "cat": "finance",
    "timeline": "2025",
    "title": "First Salary Blueprint",
    "desc": "Exactly what to do with your first salary. Split between savings, investments, rent and fun. With Excel template.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Evergreen"
  },
  {
    "id": 28,
    "emoji": "📈",
    "cat": "finance",
    "timeline": "2025",
    "title": "Start Investing with ₹500 Guide",
    "desc": "Beginner guide to mutual funds, SIPs and stocks for Indian college students. Step-by-step with screenshots.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Trending"
  },
  {
    "id": 29,
    "emoji": "🎓",
    "cat": "finance",
    "timeline": "2025",
    "title": "Scholarship Finder Bible India",
    "desc": "100 plus scholarships available for Indian students with eligibility, deadlines and application links.",
    "price": 49,
    "earnMin": 8000,
    "earnMax": 22000,
    "diff": "Easy",
    "diffPct": 10,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Unique"
  },
  {
    "id": 30,
    "emoji": "💡",
    "cat": "finance",
    "timeline": "2026",
    "title": "Student Side Hustle Playbook",
    "desc": "30 realistic ways to earn while studying in India. From freelancing to selling AI products. With starter guides.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 31,
    "emoji": "🖥️",
    "cat": "finance",
    "timeline": "2025",
    "title": "Freelancing Starter Pack for Students",
    "desc": "How to land your first freelance client on Fiverr, Upwork and LinkedIn while still in college. With portfolio templates.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Volume"
  },
  {
    "id": 32,
    "emoji": "📱",
    "cat": "social",
    "timeline": "2025",
    "title": "Instagram Growth Kit for Students",
    "desc": "Content strategy, caption templates and posting schedule for student creators wanting to grow to 10K followers.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Hot Right Now"
  },
  {
    "id": 33,
    "emoji": "▶️",
    "cat": "social",
    "timeline": "2025",
    "title": "Faceless YouTube Starter Bible",
    "desc": "Complete guide to starting a faceless YouTube channel using AI voice and stock footage. No camera needed.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Medium",
    "diffPct": 35,
    "tools": [
      "ElevenLabs",
      "Claude",
      "Canva"
    ],
    "highlight": "Trending"
  },
  {
    "id": 34,
    "emoji": "🎬",
    "cat": "social",
    "timeline": "2025",
    "title": "50 Viral Reels Script Pack",
    "desc": "50 ready-to-record reel scripts for the education and student niche. Just read, record, post and grow.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Fast Seller"
  },
  {
    "id": 35,
    "emoji": "🎨",
    "cat": "social",
    "timeline": "2025",
    "title": "Student Creator Canva Pack",
    "desc": "100 plus Canva templates for student influencers. Quote posts, carousels, story templates and highlight covers.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Canva",
      "Claude",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 36,
    "emoji": "🌟",
    "cat": "social",
    "timeline": "2026",
    "title": "Personal Brand Blueprint for Gen Z",
    "desc": "Build a personal brand online from zero while in college. Covers Instagram, LinkedIn and content strategy.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Medium",
    "diffPct": 30,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 37,
    "emoji": "🎁",
    "cat": "bundle",
    "timeline": "2025",
    "title": "Complete Student Success Bundle",
    "desc": "5 best products combined. AI toolkit plus career pack plus study system plus finance guide plus template pack.",
    "price": 199,
    "earnMin": 18000,
    "earnMax": 55000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Premium Pick"
  },
  {
    "id": 38,
    "emoji": "🚀",
    "cat": "bundle",
    "timeline": "2025",
    "title": "Career Starter Mega Pack",
    "desc": "Resume templates plus LinkedIn blueprint plus interview bible plus cold email pack. Everything to land the job.",
    "price": 199,
    "earnMin": 18000,
    "earnMax": 52000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Value"
  },
  {
    "id": 39,
    "emoji": "🤖",
    "cat": "bundle",
    "timeline": "2025",
    "title": "AI Student OS (Notion + Prompts)",
    "desc": "Complete Notion system pre-loaded with AI prompts for studying, career and life. The ultimate student setup.",
    "price": 199,
    "earnMin": 18000,
    "earnMax": 55000,
    "diff": "Easy",
    "diffPct": 18,
    "tools": [
      "Notion",
      "Claude",
      "Gumroad"
    ],
    "highlight": "Flagship"
  },
  {
    "id": 40,
    "emoji": "📘",
    "cat": "bundle",
    "timeline": "2025",
    "title": "Gen Z Career Playbook 2025",
    "desc": "Everything a Gen Z student needs to crush college, land internships and start earning. 80 plus pages PDF.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 45000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Top Pick"
  },
  {
    "id": 41,
    "emoji": "📊",
    "cat": "exam",
    "timeline": "2025",
    "title": "CAT Preparation Planner System",
    "desc": "6-month CAT study plan with weekly schedules, topic trackers and mock test logs. For serious MBA aspirants.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 42000,
    "diff": "Medium",
    "diffPct": 30,
    "tools": [
      "Claude",
      "Canva",
      "Notion"
    ],
    "highlight": "Niche Gold"
  },
  {
    "id": 42,
    "emoji": "⚡",
    "cat": "exam",
    "timeline": "2025",
    "title": "GATE Success System 2025",
    "desc": "Complete GATE preparation toolkit with subject-wise schedule, formula sheets and revision templates.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Medium",
    "diffPct": 30,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "High Demand"
  },
  {
    "id": 43,
    "emoji": "✈️",
    "cat": "exam",
    "timeline": "2026",
    "title": "Study Abroad Prep Pack",
    "desc": "Complete guide for GRE, IELTS, visa applications and university shortlisting for Indian students.",
    "price": 149,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Medium",
    "diffPct": 30,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 44,
    "emoji": "🏛️",
    "cat": "exam",
    "timeline": "2025",
    "title": "UPSC Aspirant Starter Roadmap",
    "desc": "First 90 days of UPSC preparation. What to read, how to study and how to build the right daily routine.",
    "price": 99,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Large Market"
  },
  {
    "id": 45,
    "emoji": "💚",
    "cat": "unique",
    "timeline": "2025",
    "title": "Student Mental Health Toolkit",
    "desc": "Journaling templates, stress management guides and daily check-in sheets designed for Indian college students.",
    "price": 149,
    "earnMin": 14000,
    "earnMax": 40000,
    "diff": "Easy",
    "diffPct": 15,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Underserved"
  },
  {
    "id": 46,
    "emoji": "📵",
    "cat": "unique",
    "timeline": "2025",
    "title": "Digital Minimalism Guide for Gen Z",
    "desc": "Practical system to quit doomscrolling and build focus. Includes screen time tracker and replacement habits.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 28000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Viral"
  },
  {
    "id": 47,
    "emoji": "🤝",
    "cat": "unique",
    "timeline": "2025",
    "title": "College Network Builder Kit",
    "desc": "How to build meaningful connections in college that help your career. Includes conversation starters and follow-up scripts.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 25000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Unique"
  },
  {
    "id": 48,
    "emoji": "💭",
    "cat": "unique",
    "timeline": "2026",
    "title": "Student Startup Idea Toolkit",
    "desc": "How to validate a startup idea while still in college. Includes research templates and lean canvas PDF.",
    "price": 149,
    "earnMin": 12000,
    "earnMax": 35000,
    "diff": "Medium",
    "diffPct": 28,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "2026 Rising"
  },
  {
    "id": 49,
    "emoji": "🎤",
    "cat": "unique",
    "timeline": "2025",
    "title": "Public Speaking Script Pack",
    "desc": "20 speech templates for college presentations, fests, debates and interviews. Plug-and-play format.",
    "price": 99,
    "earnMin": 10000,
    "earnMax": 25000,
    "diff": "Easy",
    "diffPct": 12,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Niche Win"
  },
  {
    "id": 50,
    "emoji": "🌍",
    "cat": "unique",
    "timeline": "2026",
    "title": "International Student Application Pack",
    "desc": "SOP templates, recommendation letter guides and application tracker for students applying abroad.",
    "price": 199,
    "earnMin": 15000,
    "earnMax": 42000,
    "diff": "Medium",
    "diffPct": 28,
    "tools": [
      "Claude",
      "Canva",
      "Gumroad"
    ],
    "highlight": "Premium"
  }
];

/* Category display info -- label, and the colors used for badges */
const CAT_META = {"ai-skills": {"label": "AI Skills", "color": "#0891B2", "bg": "#ECFEFF", "border": "#A5F3FC"}, "career": {"label": "Career Growth", "color": "#1D4ED8", "bg": "#EFF6FF", "border": "#BFDBFE"}, "study": {"label": "Study & Productivity", "color": "#047857", "bg": "#ECFDF5", "border": "#A7F3D0"}, "finance": {"label": "Finance", "color": "#B45309", "bg": "#FFFBEB", "border": "#FDE68A"}, "social": {"label": "Social Media", "color": "#BE185D", "bg": "#FDF2F8", "border": "#FBCFE8"}, "bundle": {"label": "Bundle", "color": "#6D28D9", "bg": "#F5F3FF", "border": "#DDD6FE"}, "exam": {"label": "Exam Prep", "color": "#3730A3", "bg": "#EEF2FF", "border": "#C7D2FE"}, "unique": {"label": "Trending / Unique", "color": "#C2410C", "bg": "#FFF7ED", "border": "#FED7AA"}};

/* Timeline display info -- icon and colors used for badges */
const TL_META = {"2025": {"icon": "✅", "color": "#065F46", "bg": "#D1FAE5", "border": "#6EE7B7"}, "2026": {"icon": "📈", "color": "#1E40AF", "bg": "#DBEAFE", "border": "#93C5FD"}, "Future": {"icon": "🔮", "color": "#5B21B6", "bg": "#EDE9FE", "border": "#C4B5FD"}};

/* Turns a number into a readable money string, e.g. 45000 -> ₹45K */
function fmt(n){ if(n>=100000) return '₹'+(n/100000).toFixed(1)+'L'; if(n>=1000) return '₹'+Math.round(n/1000)+'K'; return '₹'+n; }
