import type { Role } from '../lib/types'

export interface Source {
  title: string
  url: string
  kind: 'Course' | 'Docs' | 'Practice' | 'Reading' | 'Tool' | 'Community'
  free: boolean
}

export interface Roadmap {
  id: string
  title: string
  audience: Role | 'both'
  icon: string
  tag: number
  duration: string
  summary: string
  stages: { title: string; steps: { id: string; text: string }[] }[]
  sources: Source[]
}

// Step ids are stable so saved progress survives edits to the copy.
const stage = (prefix: string, title: string, steps: string[]) => ({
  title,
  steps: steps.map((text, i) => ({ id: `${prefix}-${i}`, text })),
})

export const ROADMAPS: Roadmap[] = [
  {
    id: 'web-dev', title: 'Web Development Foundations', audience: 'student', icon: 'code', tag: 0, duration: '12 weeks',
    summary: 'From your first HTML page to a deployed project you can show people.',
    stages: [
      stage('web-a', 'The building blocks', ['How the web works: browsers, servers, URLs', 'Semantic HTML: structure a real page', 'CSS: box model, flexbox and grid', 'Make a layout responsive']),
      stage('web-b', 'JavaScript', ['Variables, functions, arrays and objects', 'The DOM and events', 'Fetch data from an API', 'Async/await and error handling']),
      stage('web-c', 'Tools of the trade', ['Git basics: commit, branch, merge', 'Push a repo to GitHub', 'Use a framework (React or similar)']),
      stage('web-d', 'Ship it', ['Build a portfolio site', 'Build one project that solves your own problem', 'Deploy both and share the links']),
    ],
    sources: [
      { title: 'MDN — Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development', kind: 'Docs', free: true },
      { title: 'The Odin Project', url: 'https://www.theodinproject.com', kind: 'Course', free: true },
      { title: 'freeCodeCamp', url: 'https://www.freecodecamp.org', kind: 'Course', free: true },
      { title: 'CS50x — Harvard', url: 'https://cs50.harvard.edu/x/', kind: 'Course', free: true },
      { title: 'roadmap.sh — Frontend', url: 'https://roadmap.sh/frontend', kind: 'Reading', free: true },
    ],
  },
  {
    id: 'exam-prep', title: 'Exam Prep System', audience: 'student', icon: 'graduation', tag: 1, duration: '4–8 weeks',
    summary: 'A repeatable way to study: active recall, spaced repetition and past papers.',
    stages: [
      stage('exam-a', 'Map the exam', ['List every topic on the syllabus', 'Rate each topic: confident / shaky / lost', 'Collect past papers and mark schemes']),
      stage('exam-b', 'Build your system', ['Turn notes into question cards', 'Set up a spaced-repetition deck', 'Block study sessions on your weekly list']),
      stage('exam-c', 'Practise under pressure', ['Do one timed past paper per week', 'Log every mistake and its cause', 'Re-teach your weakest topic out loud']),
      stage('exam-d', 'Final stretch', ['Light review only in the last 48 hours', 'Pack everything the night before', 'Sleep. Seriously.']),
    ],
    sources: [
      { title: 'Learning How to Learn (Coursera)', url: 'https://www.coursera.org/learn/learning-how-to-learn', kind: 'Course', free: true },
      { title: 'Anki — spaced repetition', url: 'https://apps.ankiweb.net', kind: 'Tool', free: true },
      { title: 'Khan Academy', url: 'https://www.khanacademy.org', kind: 'Course', free: true },
      { title: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu', kind: 'Course', free: true },
      { title: 'Pomofocus timer', url: 'https://pomofocus.io', kind: 'Tool', free: true },
    ],
  },
  {
    id: 'dsa', title: 'DSA for Placements', audience: 'student', icon: 'braces', tag: 4, duration: '10 weeks',
    summary: 'The data structures and patterns that show up in coding interviews.',
    stages: [
      stage('dsa-a', 'Foundations', ['Big-O: time and space complexity', 'Arrays, strings and hashing', 'Two pointers and sliding window']),
      stage('dsa-b', 'Core structures', ['Stacks and queues', 'Linked lists', 'Binary search', 'Trees and BST traversal']),
      stage('dsa-c', 'Harder patterns', ['Heaps and priority queues', 'Graphs: BFS and DFS', 'Backtracking', 'Dynamic programming basics']),
      stage('dsa-d', 'Interview mode', ['Solve 3 timed problems a week', 'Do two mock interviews with a friend', 'Explain solutions out loud as you code']),
    ],
    sources: [
      { title: 'NeetCode roadmap', url: 'https://neetcode.io/roadmap', kind: 'Practice', free: true },
      { title: 'LeetCode', url: 'https://leetcode.com', kind: 'Practice', free: true },
      { title: 'VisuAlgo — see algorithms run', url: 'https://visualgo.net', kind: 'Tool', free: true },
      { title: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org', kind: 'Reading', free: true },
      { title: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org', kind: 'Reading', free: true },
    ],
  },
  {
    id: 'data-science', title: 'Data Science Starter', audience: 'student', icon: 'chart', tag: 2, duration: '10 weeks',
    summary: 'Python, statistics and your first models — with real datasets.',
    stages: [
      stage('ds-a', 'Python', ['Python syntax and data types', 'Functions, loops and files', 'Notebooks: Jupyter or Colab']),
      stage('ds-b', 'Data handling', ['NumPy arrays', 'pandas: load, clean, group', 'Charts with matplotlib or seaborn']),
      stage('ds-c', 'Statistics', ['Distributions, mean and variance', 'Probability basics', 'Hypothesis testing']),
      stage('ds-d', 'Machine learning', ['Train/test split and evaluation', 'Linear and logistic regression', 'Finish one Kaggle notebook end to end']),
    ],
    sources: [
      { title: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', kind: 'Course', free: true },
      { title: 'Python tutorial (official)', url: 'https://docs.python.org/3/tutorial/', kind: 'Docs', free: true },
      { title: 'Khan Academy — Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', kind: 'Course', free: true },
      { title: 'scikit-learn — Getting started', url: 'https://scikit-learn.org/stable/getting_started.html', kind: 'Docs', free: true },
      { title: 'Practical Deep Learning (fast.ai)', url: 'https://course.fast.ai', kind: 'Course', free: true },
    ],
  },
  {
    id: 'first-job', title: 'Internship & First Job', audience: 'student', icon: 'briefcase', tag: 3, duration: '6 weeks',
    summary: 'Resume, portfolio and interviews — a calm path to your first offer.',
    stages: [
      stage('job-a', 'Get ready', ['Write a one-page resume', 'Tidy your LinkedIn and GitHub', 'Pick 2–3 roles you actually want']),
      stage('job-b', 'Show your work', ['Publish a small portfolio page', 'Write up one project as a case study']),
      stage('job-c', 'Apply well', ['Make a tracker of 20 target companies', 'Ask 3 people for referrals', 'Tailor your resume per application']),
      stage('job-d', 'Interview', ['Prepare 5 stories using STAR', 'Practise common questions out loud', 'Send a thank-you note after each interview']),
    ],
    sources: [
      { title: 'Tech Interview Handbook — Resume', url: 'https://www.techinterviewhandbook.org/resume/', kind: 'Reading', free: true },
      { title: 'Overleaf CV templates', url: 'https://www.overleaf.com/gallery/tagged/cv', kind: 'Tool', free: true },
      { title: 'GitHub Pages', url: 'https://pages.github.com', kind: 'Tool', free: true },
      { title: 'LinkedIn', url: 'https://www.linkedin.com', kind: 'Community', free: true },
      { title: 'Glassdoor interview reviews', url: 'https://www.glassdoor.com', kind: 'Community', free: true },
    ],
  },
  {
    id: 'language', title: 'Learn a Language', audience: 'both', icon: 'languages', tag: 2, duration: '6 months',
    summary: 'Daily habits for listening, speaking and vocabulary that actually stick.',
    stages: [
      stage('lang-a', 'Start', ['Learn the sound system and alphabet', 'Learn the 100 most common words', 'Set a 15-minute daily habit']),
      stage('lang-b', 'Build', ['Listen to beginner audio daily', 'Add new words to a spaced-repetition deck', 'Write three sentences about your day']),
      stage('lang-c', 'Speak', ['Book your first conversation session', 'Shadow native audio for pronunciation', 'Hold a 10-minute conversation']),
    ],
    sources: [
      { title: 'Language Transfer', url: 'https://www.languagetransfer.org', kind: 'Course', free: true },
      { title: 'Duolingo', url: 'https://www.duolingo.com', kind: 'Practice', free: true },
      { title: 'Anki', url: 'https://apps.ankiweb.net', kind: 'Tool', free: true },
      { title: 'italki tutors', url: 'https://www.italki.com', kind: 'Community', free: false },
      { title: 'Forvo pronunciation', url: 'https://forvo.com', kind: 'Tool', free: true },
    ],
  },
  {
    id: 'deep-work', title: 'Deep Work & Focus', audience: 'both', icon: 'focus', tag: 1, duration: '4 weeks',
    summary: 'Protect your attention and get your important work done earlier.',
    stages: [
      stage('focus-a', 'Notice', ['Track where your time goes for 3 days', 'Find your best focus hours']),
      stage('focus-b', 'Design', ['Block two 90-minute focus sessions a week', 'Turn off non-essential notifications', 'Create a shutdown ritual for the end of the day']),
      stage('focus-c', 'Sustain', ['Review your week every Sunday', 'Keep a habit streak for 21 days']),
    ],
    sources: [
      { title: 'Cal Newport — blog', url: 'https://calnewport.com/blog/', kind: 'Reading', free: true },
      { title: 'James Clear — articles on habits', url: 'https://jamesclear.com/articles', kind: 'Reading', free: true },
      { title: 'Forest focus app', url: 'https://www.forestapp.cc', kind: 'Tool', free: false },
      { title: 'Pomofocus timer', url: 'https://pomofocus.io', kind: 'Tool', free: true },
    ],
  },
  {
    id: 'product', title: 'Product Management', audience: 'professional', icon: 'compass', tag: 0, duration: '8 weeks',
    summary: 'Discovery, prioritisation and shipping — the craft behind good products.',
    stages: [
      stage('pm-a', 'Understand users', ['Run five customer interviews', 'Write a clear problem statement', 'Map the user journey']),
      stage('pm-b', 'Decide', ['Prioritise with RICE or a similar method', 'Write a one-page product brief', 'Define success metrics']),
      stage('pm-c', 'Deliver', ['Run sprint planning with your team', 'Write user stories with acceptance criteria', 'Plan a launch and its rollout']),
      stage('pm-d', 'Learn', ['Review the metrics 2 weeks after launch', 'Hold a retrospective']),
    ],
    sources: [
      { title: 'SVPG articles', url: 'https://www.svpg.com/articles/', kind: 'Reading', free: true },
      { title: 'Atlassian — Product management guide', url: 'https://www.atlassian.com/agile/product-management', kind: 'Reading', free: true },
      { title: 'Lenny’s Newsletter', url: 'https://www.lennysnewsletter.com', kind: 'Reading', free: false },
      { title: 'Mind the Product', url: 'https://www.mindtheproduct.com', kind: 'Community', free: true },
    ],
  },
  {
    id: 'analytics', title: 'Data Analytics: Excel → SQL → BI', audience: 'professional', icon: 'chart', tag: 3, duration: '10 weeks',
    summary: 'Turn spreadsheets into answers, then into dashboards people use.',
    stages: [
      stage('an-a', 'Spreadsheets', ['Lookups: XLOOKUP and INDEX/MATCH', 'Pivot tables', 'Clean messy data']),
      stage('an-b', 'SQL', ['SELECT, WHERE and ORDER BY', 'JOINs', 'GROUP BY and aggregates', 'Window functions']),
      stage('an-c', 'Dashboards', ['Connect a BI tool to a data source', 'Build a dashboard for one real question', 'Present findings in five slides']),
    ],
    sources: [
      { title: 'Google Data Analytics Certificate', url: 'https://www.coursera.org/professional-certificates/google-data-analytics', kind: 'Course', free: false },
      { title: 'SQLBolt', url: 'https://sqlbolt.com', kind: 'Practice', free: true },
      { title: 'Mode SQL tutorial', url: 'https://mode.com/sql-tutorial', kind: 'Course', free: true },
      { title: 'Microsoft Excel help & learning', url: 'https://support.microsoft.com/en-us/excel', kind: 'Docs', free: true },
      { title: 'Power BI on Microsoft Learn', url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi', kind: 'Course', free: true },
    ],
  },
  {
    id: 'manager', title: 'New Manager Playbook', audience: 'professional', icon: 'users', tag: 4, duration: '90 days',
    summary: 'Your first 90 days leading people: 1:1s, feedback and delegation.',
    stages: [
      stage('mgr-a', 'First 30 days', ['Hold a first 1:1 with every report', 'Learn how each person likes feedback', 'Write down what your team is responsible for']),
      stage('mgr-b', 'Days 30–60', ['Set up weekly 1:1s with an agenda', 'Delegate one thing you’d usually do yourself', 'Give specific, timely feedback each week']),
      stage('mgr-c', 'Days 60–90', ['Agree goals for the next quarter', 'Ask your team for feedback on you', 'Write a team working agreement']),
    ],
    sources: [
      { title: 'Lara Hogan — blog', url: 'https://larahogan.me/blog/', kind: 'Reading', free: true },
      { title: 'First Round Review', url: 'https://review.firstround.com', kind: 'Reading', free: true },
      { title: 'Manager Tools', url: 'https://www.manager-tools.com', kind: 'Reading', free: true },
      { title: 'Radical Candor', url: 'https://www.radicalcandor.com', kind: 'Reading', free: true },
      { title: 'Harvard Business Review', url: 'https://hbr.org', kind: 'Reading', free: false },
    ],
  },
  {
    id: 'speaking', title: 'Public Speaking & Communication', audience: 'professional', icon: 'mic', tag: 2, duration: '6 weeks',
    summary: 'Clear writing, confident talks and meetings that end on time.',
    stages: [
      stage('spk-a', 'Write clearly', ['Lead with the conclusion', 'Cut every email to its shortest useful form', 'Run your writing through a readability check']),
      stage('spk-b', 'Speak', ['Record yourself giving a 2-minute talk', 'Structure talks as problem → idea → ask', 'Give one talk to a small group']),
      stage('spk-c', 'Meetings', ['Send an agenda before every meeting you run', 'End with owners and next steps']),
    ],
    sources: [
      { title: 'Toastmasters International', url: 'https://www.toastmasters.org', kind: 'Community', free: false },
      { title: 'Duarte — presentation resources', url: 'https://www.duarte.com/resources/', kind: 'Reading', free: true },
      { title: 'Hemingway Editor', url: 'https://hemingwayapp.com', kind: 'Tool', free: true },
      { title: 'TED Masterclass', url: 'https://masterclass.ted.com', kind: 'Course', free: false },
    ],
  },
  {
    id: 'agile', title: 'Agile Project Management', audience: 'professional', icon: 'kanban', tag: 1, duration: '6 weeks',
    summary: 'Run projects in short cycles with clear priorities and fewer surprises.',
    stages: [
      stage('ag-a', 'Basics', ['Read the Scrum Guide', 'Learn Kanban: WIP limits and flow', 'Pick the method that fits your team']),
      stage('ag-b', 'Run a cycle', ['Build and order a backlog', 'Run a two-week sprint', 'Hold a stand-up, review and retro']),
      stage('ag-c', 'Improve', ['Track cycle time', 'Remove one recurring blocker']),
    ],
    sources: [
      { title: 'The Scrum Guide', url: 'https://scrumguides.org', kind: 'Docs', free: true },
      { title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', kind: 'Reading', free: true },
      { title: 'PMI', url: 'https://www.pmi.org', kind: 'Community', free: false },
      { title: 'Asana — resources', url: 'https://asana.com/resources', kind: 'Reading', free: true },
    ],
  },
  {
    id: 'ux', title: 'UX Design Fundamentals', audience: 'both', icon: 'pen', tag: 0, duration: '8 weeks',
    summary: 'Research, wireframes and usability testing for screens people enjoy using.',
    stages: [
      stage('ux-a', 'Principles', ['Learn the 10 usability heuristics', 'Study visual hierarchy and spacing', 'Learn the basics of accessibility']),
      stage('ux-b', 'Process', ['Interview users and synthesise the findings', 'Sketch, then wireframe', 'Prototype in Figma']),
      stage('ux-c', 'Validate', ['Run a usability test with five people', 'Iterate and write a case study']),
    ],
    sources: [
      { title: 'Nielsen Norman Group articles', url: 'https://www.nngroup.com/articles/', kind: 'Reading', free: true },
      { title: 'Laws of UX', url: 'https://lawsofux.com', kind: 'Reading', free: true },
      { title: 'Google UX Design Certificate', url: 'https://www.coursera.org/professional-certificates/google-ux-design', kind: 'Course', free: false },
      { title: 'Figma Help Center', url: 'https://help.figma.com', kind: 'Docs', free: true },
      { title: 'Refactoring UI', url: 'https://www.refactoringui.com', kind: 'Reading', free: false },
    ],
  },
]

export const forRole = (role: Role) => ROADMAPS.filter((r) => r.audience === role || r.audience === 'both')
export const stepCount = (r: Roadmap) => r.stages.reduce((n, s) => n + s.steps.length, 0)
