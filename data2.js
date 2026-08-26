// ============================================================
// COURSE DATA — PART 2: AGILE TESTING MODULES (4-6)
// ============================================================
const MODULES_PART2 = [
{
  id: "m4",
  code: "AG-100",
  category: "Tools Assets, Functional and Domain knowledge",
  title: "Agile Fundamentals & Methodologies",
  summary: "The Agile Manifesto, how Agile differs from Waterfall, and a clear-eyed comparison of every major Agile methodology and framework you're expected to recognize — Scrum, Kanban, XP, Crystal, DSDM, and Lean.",
  minutes: 30,
  sections: [
    {
      heading: "4.1 The Agile Manifesto",
      paragraphs: [
        "The Agile Manifesto (2001) defines exactly FOUR core values. Assessments frequently test whether you can recall the count and the exact contrast — note the phrasing carefully: it values the item on the left MORE, while still recognizing value in the item on the right."
      ],
      bullets: [
        "Individuals and interactions over processes and tools",
        "Working software over comprehensive documentation",
        "Customer collaboration over contract negotiation",
        "Responding to change over following a plan"
      ],
      paragraphs2: [
        "Beneath these four values sit TWELVE supporting principles, covering ideas such as: satisfying the customer through early and continuous delivery, welcoming changing requirements even late in development, delivering working software frequently (weeks rather than months), business people and developers working together daily, building projects around motivated individuals, face-to-face conversation as the most efficient communication method, working software as the primary measure of progress, sustainable development pace, continuous attention to technical excellence and good design, simplicity (maximizing the amount of work NOT done), self-organizing teams, and regular reflection on how to become more effective."
      ]
    },
    {
      heading: "4.2 Agile vs. Waterfall",
      paragraphs: [
        "Waterfall is sequential and plan-driven: requirements are frozen up front, and each phase (Requirements → Design → Build → Test → Deploy) completes fully before the next begins. Change is expensive and resisted late in the cycle.",
        "Agile is iterative and incremental: small, cross-functional teams deliver thin, working slices of the product in short cycles (commonly called Sprints or iterations), gathering feedback continuously and adapting scope as they learn. Change is expected and embraced, even late in the project."
      ]
    },
    {
      heading: "4.3 Agile Methodologies & Frameworks",
      paragraphs: [
        "This is one of the highest-yield sections for assessments: you must be able to correctly classify a given term as a METHODOLOGY/FRAMEWORK versus an EVENT, ARTIFACT, or PRACTICE that lives inside one. A common trap: 'Sprint' and 'Retrospective' are Scrum EVENTS, not methodologies in their own right."
      ]
    },
    {
      heading: "4.4 Scrum",
      paragraphs: [
        "Scrum is the most widely adopted Agile framework, organizing work into fixed-length iterations called Sprints (commonly 1–4 weeks)."
      ],
      bullets: [
        "Roles: Product Owner (owns and prioritizes the Product Backlog, maximizes product value), Scrum Master (servant-leader who facilitates Scrum events and removes impediments), Development Team (self-organizing, cross-functional group that builds the increment).",
        "Events: Sprint Planning (defines the Sprint Goal and Sprint Backlog), Daily Scrum (a short daily sync, typically 15 minutes), Sprint Review (inspect the increment with stakeholders), Sprint Retrospective (the team inspects its own process and agrees improvements).",
        "Artifacts: Product Backlog (the single, ordered list of everything that might be needed in the product), Sprint Backlog (the subset of Product Backlog items selected for the current Sprint, plus a plan to deliver them), Increment (the sum of all completed Product Backlog items, meeting the Definition of Done)."
      ]
    },
    {
      heading: "4.5 Kanban",
      paragraphs: [
        "Kanban is a methodology for visualizing and managing workflow using a board of columns (e.g., To Do, In Progress, Done). Unlike Scrum, it does NOT require fixed-length sprints — work flows continuously and is pulled by the team as capacity allows.",
        "Its defining mechanism is the Work-In-Progress (WIP) limit — a cap on how many items can be in a given column at once, which surfaces bottlenecks immediately and forces the team to finish work before starting new work."
      ]
    },
    {
      heading: "4.6 Extreme Programming (XP)",
      paragraphs: [
        "XP is an engineering-centric Agile methodology focused on technical excellence and responding to change through disciplined coding practices."
      ],
      bullets: [
        "Pair Programming — two developers work together at one workstation, one writing code and one reviewing in real time.",
        "Test-Driven Development (TDD) — a failing automated test is written BEFORE the production code that makes it pass.",
        "Continuous Integration — code is integrated and tested frequently (often several times a day) to catch integration problems early.",
        "Refactoring — continuously improving the internal structure of code WITHOUT changing its external behavior.",
        "Collective Code Ownership — any developer can modify any part of the codebase.",
        "Small, Frequent Releases — delivering working software in the smallest viable increments."
      ]
    },
    {
      heading: "4.7 Crystal",
      paragraphs: [
        "Crystal is actually a FAMILY of methodologies (Crystal Clear, Crystal Yellow, Crystal Orange, and beyond), where the specific set of practices is scaled based on team size and project criticality — not applied rigidly and identically to every project. Crystal places people and their interactions above process, tools, and rigorous documentation."
      ]
    },
    {
      heading: "4.8 DSDM (Dynamic Systems Development Method)",
      paragraphs: [
        "DSDM is a business-driven Agile framework built around fixed time and cost, with variable scope. It is best known for two mechanisms: Timeboxing (fixed-duration work periods that are never extended) and the MoSCoW prioritization technique — Must have, Should have, Could have, Won't have (this time) — used to negotiate what fits within a fixed timebox."
      ]
    },
    {
      heading: "4.9 Lean Software Development",
      paragraphs: [
        "Lean adapts principles from Lean Manufacturing (originally Toyota) to software: Eliminate Waste, Amplify Learning, Decide as Late as Possible, Deliver as Fast as Possible, Empower the Team, Build Integrity In, and See the Whole. It heavily influences Kanban's flow-based, waste-reducing mindset."
      ]
    },
    {
      heading: "4.10 Scaling Agile — A Brief Note on Industry Trends",
      paragraphs: [
        "As organizations grow, single-team frameworks like Scrum need scaling patterns to coordinate many teams working on one product. The major scaling frameworks you should be able to recognize by name are SAFe (Scaled Agile Framework), LeSS (Large-Scale Scrum), and Nexus. These represent a current, active area of industry evolution."
      ]
    }
  ],
  quiz: [
    { id: "AG1-Q1", type: "msq", question: "Select ALL of the following that are Agile METHODOLOGIES (not events or artifacts).", options: ["Scrum", "Sprint", "Extreme Programming", "Crystal", "Retrospective"], answer: [0, 2, 3], explanation: "Scrum, Extreme Programming, and Crystal are methodologies/frameworks. Sprint and Retrospective are EVENTS that occur inside the Scrum framework, not methodologies themselves." },
    { id: "AG1-Q2", type: "tf", question: "The Agile Manifesto values 'Working software over comprehensive documentation.'", options: ["True", "False"], answer: 0, explanation: "Correct — this is one of the four core Agile Manifesto values." },
    { id: "AG1-Q3", type: "mcq", question: "Who is responsible for maximizing the value of the product and managing the Product Backlog in Scrum?", options: ["Scrum Master", "Product Owner", "Development Team", "Project Manager"], answer: 1, explanation: "The Product Owner owns and prioritizes the Product Backlog and is accountable for maximizing product value. 'Project Manager' is not a defined Scrum role at all." },
    { id: "AG1-Q4", type: "tf", question: "Kanban requires fixed-length iterations called sprints, identical to Scrum.", options: ["True", "False"], answer: 1, explanation: "False — Kanban uses continuous flow with WIP limits; it does not mandate fixed-length sprints." },
    { id: "AG1-Q5", type: "mcq", question: "Which Extreme Programming (XP) practice involves two developers working together at a single workstation?", options: ["Continuous Integration", "Pair Programming", "Collective Code Ownership", "Refactoring"], answer: 1, explanation: "Pair Programming is the XP practice of two developers collaborating in real time at one workstation." },
    { id: "AG1-Q6", type: "msq", question: "Select ALL of the following that are core SCRUM ARTIFACTS.", options: ["Product Backlog", "Sprint Backlog", "Increment", "Burndown Chart", "Daily Scrum"], answer: [0, 1, 2], explanation: "Product Backlog, Sprint Backlog, and Increment are the three core Scrum artifacts. A Burndown Chart is a common reporting tool (not a formal artifact), and the Daily Scrum is an event." },
    { id: "AG1-Q7", type: "tf", question: "DSDM prioritizes requirements using the MoSCoW technique (Must have, Should have, Could have, Won't have).", options: ["True", "False"], answer: 0, explanation: "Correct — MoSCoW is DSDM's signature prioritization technique for negotiating scope within a fixed timebox." },
    { id: "AG1-Q8", type: "mcq", question: "Which Agile framework is characterized by visualizing workflow on a board and enforcing Work-In-Progress (WIP) limits?", options: ["Scrum", "Kanban", "Extreme Programming", "Crystal"], answer: 1, explanation: "Kanban's defining mechanism is the WIP limit applied to a visualized workflow board." },
    { id: "AG1-Q9", type: "tf", question: "Crystal methodology applies an identical, rigid set of practices to every project regardless of team size or criticality.", options: ["True", "False"], answer: 1, explanation: "False — Crystal is a FAMILY of methodologies (Clear, Yellow, Orange, etc.) that scales its practices to team size and project criticality." },
    { id: "AG1-Q10", type: "mcq", question: "How many core VALUES does the Agile Manifesto define?", options: ["4", "6", "10", "12"], answer: 0, explanation: "The Agile Manifesto defines exactly 4 core values. It is the accompanying set of PRINCIPLES that numbers 12 — a very common point of confusion on assessments." }
  ]
},
{
  id: "m5",
  code: "AG-200",
  category: "Latest Technology and Industry trends",
  title: "Agile Testing Practices, Roles & Quadrants",
  summary: "How quality actually gets built into an Agile team: the whole-team approach, the Agile Testing Quadrants, TDD/BDD/ATDD, Definition of Ready/Done, estimation, and risk-based testing.",
  minutes: 30,
  sections: [
    {
      heading: "5.1 The Whole-Team Approach & Shift-Left",
      paragraphs: [
        "This is the single idea underneath everything else in Agile Testing: quality is the WHOLE TEAM'S responsibility, not the job of a separate, siloed testing team working after development is 'done.' Developers, testers, product owners, and business stakeholders collaborate continuously, throughout every sprint — not only at a hand-off stage at the very end.",
        "'Shift-left' describes moving testing activities as early as possible in the process — writing automated unit tests alongside code, clarifying acceptance criteria before a story is even started, and running exploratory testing on a feature the moment it is demoable, rather than saving all testing for a dedicated phase at the end of the release."
      ]
    },
    {
      heading: "5.2 The Agile Testing Quadrants",
      paragraphs: [
        "Developed by Brian Marick and popularized by Lisa Crispin and Janet Gregory, the Agile Testing Quadrants is a model for thinking about the full scope of testing an Agile team needs, organized along two axes: Business-facing vs. Technology-facing, and Supporting the team (guiding development) vs. Critiquing the product (evaluating the finished product)."
      ],
      bullets: [
        "Quadrant 1 (Q1) — Technology-facing, supports the team: Unit tests, Component tests. Fully automated, run continuously.",
        "Quadrant 2 (Q2) — Business-facing, supports the team: Functional tests, story tests/examples, prototypes, simulations. A mix of manual and automated.",
        "Quadrant 3 (Q3) — Business-facing, critiques the product: Exploratory testing, usability testing, User Acceptance Testing. Predominantly manual — this is where human judgment matters most.",
        "Quadrant 4 (Q4) — Technology-facing, critiques the product: Performance testing, load testing, security testing. Tool-driven, typically automated."
      ]
    },
    {
      heading: "5.3 TDD, BDD, and ATDD",
      paragraphs: [
        "These three practices are frequently confused with one another because they share the letter 'D' and the general idea of 'tests first' — but they operate at different levels and involve different people."
      ],
      bullets: [
        "Test-Driven Development (TDD) — a developer practice. Follows the Red-Green-Refactor cycle: write a failing unit test (Red), write just enough code to make it pass (Green), then improve the code's structure without changing behavior (Refactor).",
        "Behavior-Driven Development (BDD) — extends TDD outward to business language. Scenarios are written in a Given-When-Then structure (often using Gherkin syntax and tools like Cucumber), making the tests readable by non-technical stakeholders.",
        "Acceptance Test-Driven Development (ATDD) — the whole team (business, development, and testing — the 'Three Amigos') collaborates to define concrete acceptance criteria BEFORE development starts, ensuring shared understanding of 'done' from the very beginning of a story."
      ]
    },
    {
      heading: "5.4 Definition of Ready (DoR) & Definition of Done (DoD)",
      paragraphs: [
        "Definition of Ready is the team's agreed checklist of criteria a user story must satisfy BEFORE it can be pulled into a sprint — for example, acceptance criteria are written, the story is estimated, and dependencies are identified. It exists to prevent a team from starting work on a story that isn't clear enough to finish.",
        "Definition of Done is the team's agreed checklist of criteria a story (and the sprint's Increment) must satisfy to be considered truly complete — for example: code is written and peer-reviewed, unit tests are passing, functional/acceptance tests are passing, no open critical or blocker defects, and documentation is updated. DoD is a quality gate, not a suggestion."
      ]
    },
    {
      heading: "5.5 Story Points & Estimation",
      paragraphs: [
        "Agile teams commonly estimate the relative SIZE and COMPLEXITY of user stories using Story Points, rather than estimating hours directly. Story points are an abstract, relative unit — a story worth 8 points is roughly twice as complex/risky/effortful as a story worth 4 points, but this does not translate to a fixed number of hours.",
        "Planning Poker is the most common estimation technique: each team member privately selects a card (often following a Fibonacci-like sequence — 1, 2, 3, 5, 8, 13, 21) representing their estimate, then all cards are revealed simultaneously, and differences are discussed until consensus is reached."
      ]
    },
    {
      heading: "5.6 Risk-Based Testing in Agile",
      paragraphs: [
        "With limited time in each sprint, teams cannot test everything with equal depth. Risk-Based Testing prioritizes test effort based on RISK — calculated as the LIKELIHOOD of a defect occurring in an area, multiplied by the BUSINESS IMPACT if it did. High-likelihood, high-impact areas (e.g., the payment flow of an e-commerce app) receive the deepest testing; low-likelihood, low-impact areas receive lighter coverage."
      ]
    }
  ],
  quiz: [
    { id: "AG2-Q1", type: "mcq", question: "In the Agile Testing Quadrants model, which quadrant includes unit and component tests that are technology-facing and support the team?", options: ["Q1", "Q2", "Q3", "Q4"], answer: 0, explanation: "Q1 is technology-facing and supports the team: fully automated unit and component tests." },
    { id: "AG2-Q2", type: "msq", question: "Select ALL quadrants that are TYPICALLY automated per the Agile Testing Quadrants model.", options: ["Q1 (Unit/Component tests)", "Q2 (Functional/story tests)", "Q3 (Exploratory/usability testing)", "Q4 (Performance/security testing)"], answer: [0, 1, 3], explanation: "Q1, Q2, and Q4 are largely automated (or a mix leaning automated for Q2). Q3 — exploratory and usability testing — is predominantly MANUAL, since it depends on human judgment." },
    { id: "AG2-Q3", type: "tf", question: "In BDD, scenarios are typically written using a Given-When-Then structure.", options: ["True", "False"], answer: 0, explanation: "Correct — Given-When-Then (often in Gherkin syntax) is the standard BDD scenario structure." },
    { id: "AG2-Q4", type: "mcq", question: "Which practice involves writing a FAILING automated test before writing the production code that makes it pass?", options: ["BDD", "TDD", "ATDD", "Exploratory Testing"], answer: 1, explanation: "This is Test-Driven Development's Red-Green-Refactor cycle, starting with a failing (Red) test." },
    { id: "AG2-Q5", type: "tf", question: "The whole-team approach to Agile testing means only the dedicated QA engineers are responsible for quality.", options: ["True", "False"], answer: 1, explanation: "False — the whole-team approach explicitly means quality is a shared responsibility across developers, testers, and the product owner, not siloed to QA." },
    { id: "AG2-Q6", type: "msq", question: "Select ALL criteria commonly included in a Definition of Done (DoD).", options: ["Code reviewed", "Unit tests passing", "Acceptance criteria met", "Sprint Planning completed", "No open critical/blocker defects"], answer: [0, 1, 2, 4], explanation: "Code review, passing unit tests, met acceptance criteria, and no open critical defects are typical DoD items. Sprint Planning is a Scrum event, not a completion criterion." },
    { id: "AG2-Q7", type: "mcq", question: "Which technique uses relative sizing and a Fibonacci-like numeric sequence to estimate the effort of user stories?", options: ["Planning Poker / Story Points", "Burndown Analysis", "Risk-Based Testing", "Boundary Value Analysis"], answer: 0, explanation: "Planning Poker uses cards following a Fibonacci-like sequence to arrive at consensus story-point estimates." },
    { id: "AG2-Q8", type: "tf", question: "Acceptance Test-Driven Development (ATDD) typically involves collaboration between business, development, and testing (the 'Three Amigos') before coding begins.", options: ["True", "False"], answer: 0, explanation: "Correct — ATDD is defined by this upfront, three-perspective collaboration to agree on acceptance criteria before work starts." },
    { id: "AG2-Q9", type: "mcq", question: "Risk-based testing prioritizes test effort primarily based on:", options: ["Alphabetical order of the requirements document", "The likelihood of failure combined with its business impact", "Which developer is available first", "The order test cases were originally written"], answer: 1, explanation: "Risk = Likelihood × Impact. Risk-based testing directs the deepest effort toward high-likelihood, high-impact areas." },
    { id: "AG2-Q10", type: "tf", question: "Definition of Ready (DoR) describes the criteria a user story must meet BEFORE it can be pulled into a sprint.", options: ["True", "False"], answer: 0, explanation: "Correct — DoR is the entry gate for a story; DoD is the exit gate." }
  ]
},
{
  id: "m6",
  code: "AG-300",
  category: "Latest Technology and Industry trends",
  title: "Agile Metrics, Reporting & Tools",
  summary: "How Agile teams measure themselves: velocity, burndown and burnup charts, cumulative flow diagrams, defect metrics, and the tooling ecosystem that ties it all together.",
  minutes: 25,
  sections: [
    {
      heading: "6.1 Velocity",
      paragraphs: [
        "Velocity is the average amount of work — usually measured in story points — that a team completes per sprint, calculated from several recent sprints. It is used to FORECAST how much work the team can realistically commit to in future sprints and to project a release date. Velocity is a team-level planning tool, not an individual performance metric, and should never be compared across different teams (each team's points are relative to itself)."
      ]
    },
    {
      heading: "6.2 Sprint Burndown Chart",
      paragraphs: [
        "A Sprint Burndown Chart tracks REMAINING work (in story points or hours) against time within a single sprint. It plots an 'ideal' line (a straight line assuming steady, even progress) against the 'actual' line (real remaining work each day), making it immediately visible whether the team is on pace to finish the sprint."
      ]
    },
    {
      heading: "6.3 Burnup Chart",
      paragraphs: [
        "A Burnup Chart tracks two lines: total scope and completed work, both trending upward over time toward a release. Its key advantage over a burndown chart is that it clearly separates 'work completed' from 'scope changes' — if scope increases mid-project, a burndown chart's target line can misleadingly appear to move, while a burnup chart shows the scope line rising honestly and the completed-work line still climbing steadily beneath it."
      ]
    },
    {
      heading: "6.4 Release Burndown Chart",
      paragraphs: [
        "A Release Burndown Chart extends the burndown concept across an entire RELEASE (multiple sprints), tracking total remaining backlog work sprint over sprint. It is the primary tool used to forecast whether a release will hit its target date, and it is where teams monitor deviation between planned and actual progress at the release level — the team's own internal thresholds for an acceptable deviation range are typically defined by that team's own reporting standards, so always confirm the specific tolerance your organization uses rather than assuming a universal number."
      ]
    },
    {
      heading: "6.5 Cumulative Flow Diagram (CFD)",
      paragraphs: [
        "A Cumulative Flow Diagram is a stacked area chart showing the number of work items in EACH workflow state (e.g., To Do, In Progress, Testing, Done) over time. It is especially valuable in Kanban. The single most important reading skill: a widening band for any one stage is a direct visual signal of a BOTTLENECK — work is entering that stage faster than it's leaving."
      ]
    },
    {
      heading: "6.6 Defect & Quality Metrics",
      paragraphs: [
        "Beyond flow metrics, Agile teams track a small set of defect-focused metrics to gauge test effectiveness."
      ],
      bullets: [
        "Defect Density — number of confirmed defects divided by the size of the software (e.g., per 1,000 lines of code, or per story/feature).",
        "Defect Leakage / Escape Rate — the proportion of defects that escaped detection in one phase and were found later (e.g., escaped to production). A HIGH escape rate signals WEAK, not strong, test effectiveness before release.",
        "Defect Removal Efficiency (DRE) — the percentage of total defects found and fixed BEFORE release, out of all defects found (before release + after release). Formula: DRE = ( Defects found before release ÷ ( Defects found before release + Defects found after release ) ) × 100.",
        "Test Automation Coverage % — as covered in Module 3: (Automated ÷ (Automated + Manual)) × 100 — reused here as a standard Agile team health metric.",
        "Test Case Pass % — (Passed test cases ÷ Total executed test cases) × 100, a straightforward build-health signal."
      ]
    },
    {
      heading: "6.7 The Agile & Test Management Tooling Ecosystem",
      paragraphs: [
        "A working knowledge of the tool categories (not deep expertise in any one) is expected at an assessment level."
      ],
      bullets: [
        "Agile Project/Work Management — Jira, Azure DevOps, Rally, Trello (particularly strong for Kanban boards).",
        "Test Case Management — TestRail, Zephyr, qTest.",
        "Collaboration & Documentation — Confluence.",
        "CI/CD & Automation — Jenkins, Azure Pipelines, GitHub Actions, Selenium, Cypress, Playwright."
      ]
    }
  ],
  quiz: [
    { id: "AG3-Q1", type: "mcq", question: "Velocity in Scrum is best defined as:", options: ["The number of defects fixed per sprint", "The average amount of work (in story points) a team completes per sprint", "The speed of automated code deployment", "The number of sprints planned in a release"], answer: 1, explanation: "Velocity is the team's average story-point throughput per sprint, calculated from recent sprint history, and is used for forecasting." },
    { id: "AG3-Q2", type: "tf", question: "A Sprint Burndown Chart typically shows remaining work over time, with an ideal line for comparison.", options: ["True", "False"], answer: 0, explanation: "Correct — the ideal line (steady, even progress) is plotted against the actual remaining-work line to visualize sprint pace." },
    { id: "AG3-Q3", type: "mcq", question: "Which chart is particularly useful for visualizing scope CHANGES during a project, because it separately shows both completed work and total scope over time?", options: ["Burndown Chart", "Burnup Chart", "Cumulative Flow Diagram", "Velocity Chart"], answer: 1, explanation: "A Burnup Chart plots total scope and completed work as two separate rising lines, making scope changes visually honest and easy to spot." },
    { id: "AG3-Q4", type: "msq", question: "Select ALL of the following that are commonly used metrics for assessing Agile team and quality performance.", options: ["Velocity", "Defect Density", "Cumulative Flow Diagram", "Test Automation Coverage %", "Server Uptime"], answer: [0, 1, 2, 3], explanation: "Velocity, Defect Density, CFD, and Test Automation Coverage % are all standard Agile/quality metrics. Server Uptime is an infrastructure/ops metric, not an Agile delivery metric." },
    { id: "AG3-Q5", type: "tf", question: "A widening band for a particular stage in a Cumulative Flow Diagram typically indicates a bottleneck in the workflow.", options: ["True", "False"], answer: 0, explanation: "Correct — a widening band means items are accumulating in that stage faster than they're moving out of it, the visual signature of a bottleneck." },
    { id: "AG3-Q6", type: "mcq", question: "What is the standard formula for Functional Test Automation Coverage %?", options: ["(Manual test cases ÷ Automated test cases) × 100", "(Automated test cases ÷ (Automated + Manual test cases)) × 100", "(Passed test cases ÷ Executed test cases) × 100", "(Defects found ÷ Test cases executed) × 100"], answer: 1, explanation: "Automation Coverage % measures automated cases as a proportion of the total (automated + manual) test suite." },
    { id: "AG3-Q7", type: "mcq", question: "Defect Removal Efficiency (DRE) measures:", options: ["The speed at which defects are logged into the tracking tool", "The percentage of total defects found and fixed BEFORE release, out of all defects found before and after release", "The number of testers assigned to fix defects", "The average time it takes to close a defect ticket"], answer: 1, explanation: "DRE = (Defects found before release ÷ (Defects found before release + Defects found after release)) × 100 — a direct measure of how much testing effectiveness happened before the product reached users." },
    { id: "AG3-Q8", type: "tf", question: "The Cumulative Flow Diagram tracks the number of work items in each workflow state over time.", options: ["True", "False"], answer: 0, explanation: "Correct — this is the exact definition of a CFD: a stacked view of item counts per state, over time." },
    { id: "AG3-Q9", type: "msq", question: "Select ALL of the following that are commonly used Agile / test management tools.", options: ["Jira", "Azure DevOps", "TestRail", "Photoshop", "Trello"], answer: [0, 1, 2, 4], explanation: "Jira, Azure DevOps, TestRail, and Trello are all Agile/test management tools. Photoshop is a design tool, unrelated to work or test management." },
    { id: "AG3-Q10", type: "tf", question: "A high defect leakage/escape rate to production indicates strong test effectiveness before release.", options: ["True", "False"], answer: 1, explanation: "False — the opposite is true. A HIGH escape rate means MORE defects slipped past testing into production, which signals WEAK pre-release test effectiveness." }
  ]
}
];
