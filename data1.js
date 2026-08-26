// ============================================================
// COURSE DATA — PART 1: FUNCTIONAL TESTING MODULES (1-3)
// ============================================================
const MODULES_PART1 = [
{
  id: "m1",
  code: "FT-100",
  category: "Basic, Development, Programming and Configuration knowledge",
  title: "Functional Testing Fundamentals",
  summary: "The foundation of everything that follows: what functional testing actually is, where it sits in the SDLC and STLC, the levels of testing every engineer must know, and the core testing types you will use every single day.",
  minutes: 25,
  sections: [
    {
      heading: "1.1 What Is Functional Testing?",
      paragraphs: [
        "Functional testing is a black-box testing technique that verifies each function of a software application against its functional requirements or specifications. The tester supplies input, executes a function, and examines the output — the internal code structure, paths, and implementation details are never inspected. In short, functional testing answers the question: does the system do what it is supposed to do?",
        "Every functional test traces back to a documented behavior — a business rule, a user story, an acceptance criterion, or a workflow. If a requirement cannot be stated as an observable behavior, it cannot be functionally tested; this is why clear, testable requirements are treated as a first-class deliverable in any quality process, not an afterthought."
      ],
      bullets: [
        "Validates inputs, outputs, calculations, business rules, and user workflows.",
        "Is concerned with WHAT the system does, never HOW it is built internally.",
        "Is contrasted with non-functional testing, which validates HOW WELL the system performs — its performance, security, usability, reliability, and scalability."
      ]
    },
    {
      heading: "1.2 Functional vs. Non-Functional Testing",
      paragraphs: [
        "These two categories are frequently confused on assessments because the line looks thin but is conceptually sharp. A functional test asks 'does the login screen accept a valid username and password and take the user to the dashboard?' A non-functional test asks 'does the login screen respond within two seconds under 10,000 concurrent users, and is the password field masked and encrypted in transit?'"
      ],
      bullets: [
        "Functional: unit testing, integration testing, system testing, smoke testing, sanity testing, regression testing, UAT.",
        "Non-functional: performance/load/stress testing, security testing, usability testing, compatibility testing, reliability and recovery testing."
      ]
    },
    {
      heading: "1.3 SDLC and STLC — Where Testing Fits",
      paragraphs: [
        "The Software Development Life Cycle (SDLC) describes how software is built: Requirements, Design, Development, Testing, Deployment, and Maintenance. In a Waterfall model these phases run sequentially; in Agile they run in short, repeating iterations, with a thin slice of every phase happening inside each sprint.",
        "The Software Testing Life Cycle (STLC) is the testing-specific sub-process that runs alongside the SDLC. Its phases are, in order: Requirement Analysis, Test Planning, Test Case Design, Test Environment Setup, Test Execution, and Test Closure. Each phase has entry and exit criteria, and each produces a concrete artifact — a test plan, a set of test cases, a test summary report."
      ],
      bullets: [
        "Requirement Analysis — testability review, clarifying questions logged to the business analyst.",
        "Test Planning — scope, strategy, resources, schedule, entry/exit criteria, and risk analysis are defined.",
        "Test Case Design — test cases and test data are authored and reviewed; the Requirement Traceability Matrix (RTM) is built here.",
        "Test Environment Setup — hardware, software, network, and test data are configured and smoke-checked.",
        "Test Execution — test cases are run, results are logged, and defects are raised.",
        "Test Closure — completion report, lessons learned, and metrics (pass %, defect density) are finalized."
      ]
    },
    {
      heading: "1.4 The Four Levels of Testing",
      paragraphs: [
        "Testing is organized into levels that move from the smallest unit of code outward to the full, integrated, business-ready system. Every certification-style assessment expects you to know which level catches which class of defect, and who typically owns it."
      ],
      bullets: [
        "Unit Testing — verifies the smallest testable piece of code (a function, method, or class) in isolation. Usually written and executed by developers, and is predominantly white-box.",
        "Integration Testing — verifies the interfaces and data flow between two or more integrated units or modules. Common approaches: Big Bang (integrate everything at once and test), Top-Down (test from the top of the module hierarchy downward, using stubs for lower modules), Bottom-Up (test from the lowest modules upward, using drivers to simulate calling modules), and Sandwich/Hybrid (a combination of both).",
        "System Testing — verifies the complete, integrated system against the full set of specified requirements, end to end. This is black-box testing performed in an environment that closely mirrors production.",
        "Acceptance Testing — verifies that the system meets business needs and is ready for release. Includes User Acceptance Testing (UAT, performed by real business users), Alpha Testing (in-house, simulated users), Beta Testing (real users in a real environment, pre-release), Contract & Regulation Acceptance Testing, and Operational Acceptance Testing (backup/recovery, maintainability)."
      ]
    },
    {
      heading: "1.5 Core Types of Functional Testing",
      paragraphs: [
        "Beyond the four levels, day-to-day QA work is described using a smaller, more practical vocabulary. These terms describe the intent and depth of a test pass, not where it sits in the SDLC."
      ],
      bullets: [
        "Smoke Testing — a shallow-and-wide pass across the major features of a new build, run to confirm the build is stable enough to accept further testing. Also called Build Verification Testing.",
        "Sanity Testing — a narrow-and-deep pass focused on a specific area of functionality, typically after a small code change or defect fix, to confirm that area works as expected before a full regression cycle.",
        "Regression Testing — re-running previously passed test cases after a change (new feature, defect fix, configuration change) to confirm existing functionality has not broken.",
        "Re-testing / Confirmation Testing — specifically re-executing the exact test case that originally found a defect, to confirm the defect is now fixed. This is not the same as regression testing.",
        "User Acceptance Testing (UAT) — business stakeholders validate that the system satisfies real-world business needs before go-live.",
        "Cross-Browser / Cross-Platform Testing — confirms consistent functional behavior across different browsers, devices, and operating systems."
      ]
    },
    {
      heading: "1.6 Requirements as the Test Basis",
      paragraphs: [
        "Every functional test case must trace back to a source of truth. In traditional projects this is a Business Requirements Document (BRD) or Functional Requirements Specification (FRS); in Agile projects it is typically a user story with clearly written acceptance criteria.",
        "The Requirement Traceability Matrix (RTM) is the artifact that formally links requirements to test cases (and later, to defects). It is the tool an assessor uses to answer one question with certainty: is every requirement covered by at least one test? A gap in the RTM is a gap in test coverage — full stop."
      ]
    }
  ],
  quiz: [
    { id: "FT1-Q1", type: "tf", question: "Functional testing is a type of white-box testing that requires knowledge of the internal code structure.", options: ["True", "False"], answer: 1, explanation: "Functional testing is a black-box technique — testers validate inputs and outputs against requirements without inspecting or needing to know the internal code." },
    { id: "FT1-Q2", type: "mcq", question: "Which level of testing is typically written and executed by developers on an individual function or class, in isolation?", options: ["System Testing", "Unit Testing", "User Acceptance Testing", "Integration Testing"], answer: 1, explanation: "Unit Testing verifies the smallest testable piece of code in isolation and is predominantly owned by developers." },
    { id: "FT1-Q3", type: "msq", question: "Select ALL of the following that are considered types of FUNCTIONAL testing.", options: ["Smoke Testing", "Load Testing", "Sanity Testing", "Security Testing", "Regression Testing"], answer: [0, 2, 4], explanation: "Smoke, Sanity, and Regression Testing all validate functional behavior. Load and Security Testing are non-functional — they validate performance and protection, not business behavior." },
    { id: "FT1-Q4", type: "tf", question: "System Testing is typically performed using a white-box approach focused on code paths.", options: ["True", "False"], answer: 1, explanation: "System Testing is black-box and end-to-end — it validates the fully integrated system against requirements, not internal code paths." },
    { id: "FT1-Q5", type: "mcq", question: "What does UAT stand for, and who typically performs it?", options: ["Unit Acceptance Testing — performed by developers", "User Acceptance Testing — performed by business users or customers", "Unified Application Testing — performed by the QA team", "Universal Access Testing — performed for accessibility compliance only"], answer: 1, explanation: "UAT is User Acceptance Testing, performed by real business stakeholders to confirm the system meets real-world business needs before release." },
    { id: "FT1-Q6", type: "mcq", question: "Which integration testing approach integrates ALL modules simultaneously and tests the system as a whole, only after every unit has passed unit testing?", options: ["Top-Down", "Bottom-Up", "Big Bang", "Sandwich/Hybrid"], answer: 2, explanation: "Big Bang integration combines all modules at once and tests the fully assembled system in a single pass — high risk, but fast." },
    { id: "FT1-Q7", type: "tf", question: "Non-functional testing is primarily concerned with HOW WELL a system performs, rather than WHAT it does.", options: ["True", "False"], answer: 0, explanation: "Correct — non-functional testing covers performance, security, usability, and reliability: the quality attributes, not the business behavior." },
    { id: "FT1-Q8", type: "msq", question: "Select ALL sources that can validly serve as the BASIS for functional test case design.", options: ["Business Requirements Document (BRD)", "Server configuration logs", "User Stories with Acceptance Criteria", "Functional Requirements Specification (FRS)", "Deployment shell scripts"], answer: [0, 2, 3], explanation: "The BRD, user stories with acceptance criteria, and the FRS all describe intended business behavior. Server logs and deployment scripts describe infrastructure, not requirements." },
    { id: "FT1-Q9", type: "mcq", question: "In the STLC, during which phase is the Requirement Traceability Matrix (RTM) typically initiated?", options: ["Test Closure", "Test Execution", "Requirement Analysis / Test Planning", "Test Environment Setup"], answer: 2, explanation: "The RTM is built as requirements are analyzed and test cases are planned, so every requirement can be mapped forward to a test case." },
    { id: "FT1-Q10", type: "tf", question: "Re-testing (confirmation testing) specifically re-executes the exact test case that originally found a defect, to confirm the fix.", options: ["True", "False"], answer: 0, explanation: "Correct. Re-testing is targeted at a known defect's original failing test case — this is distinct from regression testing, which re-runs a broader suite of previously-passing tests." }
  ]
},
{
  id: "m2",
  code: "FT-200",
  category: "Design, Architecture, Framework and Business Process knowledge",
  title: "Functional Test Design Techniques",
  summary: "The formal, black-box design techniques that turn a requirement into a small, high-value set of test cases — equivalence partitioning, boundary value analysis, decision tables, state transitions, use cases, and experience-based techniques.",
  minutes: 30,
  sections: [
    {
      heading: "2.1 Why Design Techniques Matter",
      paragraphs: [
        "You cannot test every possible input. A single text field accepting a number from 1 to 100 already has more theoretical test combinations than any project has time for. Test design techniques exist to systematically reduce an infinite input space down to a small set of test cases that still gives you strong confidence — this is the entire discipline of test design.",
        "These techniques are 'black-box' — they are derived purely from a specification, not from source code. They are the techniques you are expected to name, recognize, and apply correctly on any Functional or Agile Testing assessment."
      ]
    },
    {
      heading: "2.2 Equivalence Partitioning (EP)",
      paragraphs: [
        "Equivalence Partitioning divides a set of possible input (or output) values into partitions — groups that the system is expected to treat identically. Instead of testing every value, you test one representative value from each partition, on the assumption that if one value in a partition is handled correctly, all values in that partition will be too.",
        "Both VALID partitions (inputs the system should accept) and INVALID partitions (inputs the system should reject, e.g. via a validation error) must be identified and tested."
      ],
      bullets: [
        "Example: an age field accepting 18–65. Partitions: below 18 (invalid), 18–65 (valid), above 65 (invalid).",
        "One test value per partition is the minimum requirement — e.g., 10 (invalid-low), 40 (valid), 90 (invalid-high)."
      ]
    },
    {
      heading: "2.3 Boundary Value Analysis (BVA)",
      paragraphs: [
        "Defects disproportionately cluster at the EDGES of input ranges — off-by-one errors are the most common bug in software. Boundary Value Analysis is built directly on top of Equivalence Partitioning: for every partition boundary, you test the boundary value itself, and the values immediately on either side of it.",
        "For a boundary of minimum 18 and maximum 65 (inclusive), classic 3-point BVA tests: 17, 18, 19 (around the minimum) and 64, 65, 66 (around the maximum)."
      ]
    },
    {
      heading: "2.4 Decision Table Testing",
      paragraphs: [
        "When system behavior depends on a COMBINATION of conditions rather than a single input, Equivalence Partitioning and BVA are no longer enough — this is where Decision Table Testing takes over. A decision table lists every condition as a row (or column), lists every logically possible combination of TRUE/FALSE values for those conditions, and specifies the resulting action for each combination.",
        "This technique guarantees that every meaningful combination of business rules is covered — it is the go-to technique for complex eligibility rules, discount logic, and approval workflows."
      ]
    },
    {
      heading: "2.5 State Transition Testing",
      paragraphs: [
        "Some systems behave differently depending on their CURRENT STATE and the sequence of events that led there — not just the current input. State Transition Testing models the system as a finite set of states, the events that trigger movement between them, and the resulting actions.",
        "A classic example is a login system: Logged Out → (valid credentials) → Logged In; Logged Out → (3 consecutive invalid attempts) → Locked. State Transition Testing specifically targets both VALID transitions and INVALID transitions (an event that should NOT be allowed to happen in a given state)."
      ]
    },
    {
      heading: "2.6 Use Case Testing",
      paragraphs: [
        "Use Case Testing derives test scenarios directly from documented use cases — real-world interactions between an actor (usually the user) and the system to achieve a goal. Each use case typically defines a Basic (Main) Flow — the happy path — plus one or more Alternate Flows (valid variations) and Exception Flows (error conditions). A complete test design walks all three."
      ]
    },
    {
      heading: "2.7 Experience-Based Techniques: Error Guessing & Exploratory Testing",
      paragraphs: [
        "Not every defect is found through formal, specification-derived techniques. Error Guessing relies on the tester's own experience, intuition, and knowledge of historically common defect types (e.g., testers instinctively try empty fields, special characters, or extremely large inputs) to find bugs that formal methods miss.",
        "Exploratory Testing goes further: test design, test execution, and learning happen SIMULTANEOUSLY, not as separate sequential activities. It is not 'unstructured, undocumented ad-hoc testing' — professional exploratory testing is usually session-based, guided by a time-boxed charter with a specific mission, and the findings are logged as the session runs.",
        "Checklist-Based Testing uses a predefined list of items or standards (e.g., 'all form fields have validation,' 'all error messages are logged') to guide coverage, typically compiled from tester experience or a compliance standard."
      ]
    }
  ],
  quiz: [
    { id: "FT2-Q1", type: "mcq", question: "Which technique is built on the principle that defects most commonly cluster at the edges of an input range?", options: ["Equivalence Partitioning", "Boundary Value Analysis", "Decision Table Testing", "State Transition Testing"], answer: 1, explanation: "Boundary Value Analysis specifically targets the minimum, maximum, and just-inside/just-outside values of a range, where off-by-one defects are most common." },
    { id: "FT2-Q2", type: "tf", question: "Equivalence Partitioning requires testing every possible value within an input range.", options: ["True", "False"], answer: 1, explanation: "False — EP groups values into partitions expected to behave identically and tests only one representative value per partition, which is the whole point of the technique." },
    { id: "FT2-Q3", type: "msq", question: "A field accepts an age from 18 to 60 (inclusive). Select ALL values that classic 3-point Boundary Value Analysis would test.", options: ["17", "18", "19", "40", "59", "60", "61"], answer: [0, 1, 2, 4, 5, 6], explanation: "3-point BVA tests the boundary and the value on each side: 17-18-19 around the minimum, and 59-60-61 around the maximum. 40 is a nominal mid-range value, not a boundary point." },
    { id: "FT2-Q4", type: "mcq", question: "Which black-box technique is most suitable for testing complex business rules that depend on multiple combined conditions (e.g., loan eligibility rules)?", options: ["Boundary Value Analysis", "Decision Table Testing", "Error Guessing", "Use Case Testing"], answer: 1, explanation: "Decision Table Testing systematically covers every logical combination of multiple conditions and their resulting actions — exactly what's needed for interacting business rules." },
    { id: "FT2-Q5", type: "tf", question: "State Transition Testing is useful for systems where the system's behavior depends on its current state and the sequence of prior events.", options: ["True", "False"], answer: 0, explanation: "Correct — State Transition Testing exists precisely to model and test systems whose valid behavior changes based on state history, like login lockouts or order status workflows." },
    { id: "FT2-Q6", type: "mcq", question: "Error Guessing is best described as:", options: ["A formal technique using a mathematical coverage model", "An experience-based technique relying on tester intuition about likely defect types", "A technique that requires a fully populated decision table", "A technique that can only be applied to automated tests"], answer: 1, explanation: "Error Guessing is explicitly experience-based — it has no formal coverage model, relying instead on the tester's knowledge of historically common defect patterns." },
    { id: "FT2-Q7", type: "msq", question: "Select ALL of the flows typically derived from a documented Use Case for test design.", options: ["Basic / Main Flow", "Alternate Flow", "Exception Flow", "Regression Flow", "Build Flow"], answer: [0, 1, 2], explanation: "A use case defines a Basic Flow, Alternate Flows, and Exception Flows. 'Regression Flow' and 'Build Flow' are not use-case elements." },
    { id: "FT2-Q8", type: "tf", question: "Exploratory testing separates test design and test execution into two distinct, sequential phases.", options: ["True", "False"], answer: 1, explanation: "False — the defining characteristic of exploratory testing is that design, execution, and learning happen simultaneously." },
    { id: "FT2-Q9", type: "mcq", question: "Which technique organizes conditions and their resulting actions into rows/columns to guarantee all rule combinations are tested?", options: ["State Transition Diagram", "Decision Table", "Equivalence Class Table", "Use Case Diagram"], answer: 1, explanation: "This is the definition of a Decision Table — conditions as inputs, actions as outputs, one column per unique combination." },
    { id: "FT2-Q10", type: "tf", question: "Checklist-based testing relies on a predefined list of items to verify, often built from tester experience or a compliance standard.", options: ["True", "False"], answer: 0, explanation: "Correct — checklists compile known-important items (validation rules, standards, common gaps) to ensure consistent coverage across cycles." }
  ]
},
{
  id: "m3",
  code: "FT-300",
  category: "Solutioning, Deployment and Implementation knowledge",
  title: "Test Execution, Defect Management & Automation",
  summary: "From a written test case to a released feature: how test execution is tracked, how the defect life cycle works, when and how to automate, and the frameworks and metrics that make automation sustainable.",
  minutes: 30,
  sections: [
    {
      heading: "3.1 Anatomy of a Test Case",
      paragraphs: [
        "A well-formed test case is a reusable, unambiguous artifact — anyone on the team should be able to pick it up and execute it identically. At minimum, a test case includes: a unique Test Case ID, a descriptive Title, Preconditions (system state required before starting), numbered Test Steps, the Expected Result for each step or the case as a whole, and — after execution — the Actual Result and a Pass/Fail/Blocked Status."
      ]
    },
    {
      heading: "3.2 Test Execution & Test Cycles",
      paragraphs: [
        "Test execution is the act of running designed test cases against a build, comparing actual behavior to expected behavior, and logging the outcome. A single round through the full planned test suite is called a test cycle; most projects run multiple cycles (Cycle 1 finds defects, developers fix them, Cycle 2 re-verifies fixes plus regresses the rest of the suite, and so on) until exit criteria are met."
      ]
    },
    {
      heading: "3.3 The Defect (Bug) Life Cycle",
      paragraphs: [
        "Every defect moves through a defined life cycle from discovery to closure. While exact status names vary by tool (Jira, Azure DevOps, Bugzilla), the underlying flow is universal: New → Assigned → Open/In Progress → Fixed → Retest → Verified → Closed. Branches exist for Reopened (fix verification failed), Deferred (valid, but deprioritized to a later release), Rejected (not a valid defect — working as designed), and Duplicate."
      ],
      bullets: [
        "New — defect has just been logged by a tester.",
        "Assigned — a developer or team has been assigned ownership.",
        "Open / In Progress — actively being worked on.",
        "Fixed — the developer believes the code change resolves the issue.",
        "Retest — the tester re-executes the originally failing test case.",
        "Verified / Closed — the fix is confirmed and the defect record is closed.",
        "Reopened — the retest failed; the defect returns to In Progress.",
        "Deferred / Rejected / Duplicate — the defect is valid-but-postponed, invalid, or already logged elsewhere."
      ]
    },
    {
      heading: "3.4 Severity vs. Priority — The Most Commonly Confused Pair",
      paragraphs: [
        "Severity and Priority are two INDEPENDENT dimensions describing a defect, and assessments love to test whether you truly understand the difference.",
        "Severity measures the IMPACT of the defect on the functionality of the system — how badly is the system broken? (Critical, High, Medium, Low). Priority measures the URGENCY with which the defect should be fixed relative to business needs and release timelines (Urgent, High, Medium, Low).",
        "A defect can be High Severity but Low Priority — for example, a crash in a rarely-used administrative report that only three internal users ever open. Equally, a defect can be Low Severity but High Priority — a misspelled company name on the login page is cosmetically trivial (low severity) but must be fixed before a public launch (high priority)."
      ]
    },
    {
      heading: "3.5 When (and When Not) to Automate",
      paragraphs: [
        "Automation is a powerful lever, but not a universal one. Good automation candidates are repetitive, stable (the UI/workflow is not actively changing), high-value regression tests, data-driven scenarios, and tests that are slow or error-prone to run manually. Poor candidates include one-off tests, exploratory testing (automation cannot replace human judgment and learning), and features whose UI is still actively evolving, where scripts would need constant rewriting."
      ]
    },
    {
      heading: "3.6 Automation Frameworks",
      paragraphs: [
        "A framework is the set of rules, structure, and reusable components that automated tests are built on top of. Choosing the right one dramatically affects maintenance cost."
      ],
      bullets: [
        "Linear (Record & Playback) — simplest, scripts recorded action-by-action; brittle and hard to maintain at scale.",
        "Modular Framework — the application is broken into independent, reusable script modules that are combined to build larger tests.",
        "Data-Driven Framework — separates test logic from test data, so the same script executes with many different data sets pulled from an external source (spreadsheet, database, CSV).",
        "Keyword-Driven Framework — test steps are represented as reusable 'keywords' (e.g., ClickButton, EnterText) which are combined into readable test cases, often usable by non-programmers.",
        "Hybrid Framework — combines data-driven and keyword-driven approaches for maximum reuse and flexibility.",
        "Behavior-Driven Development (BDD) Framework — tests are written in a business-readable Given-When-Then syntax (e.g., Cucumber/Gherkin), bridging business and technical teams.",
        "Page Object Model (POM) — a design pattern (not a full framework on its own) that isolates page-specific locators and interactions into dedicated classes, dramatically improving maintainability of UI automation."
      ]
    },
    {
      heading: "3.7 Automation & Quality Metrics",
      paragraphs: [
        "Test Automation Coverage % measures how much of the functional test suite has been automated. The standard formula is:",
      ],
      formula: "Functional Test Automation Coverage % = ( Automated Test Cases ÷ ( Automated Test Cases + Manual Test Cases ) ) × 100",
      paragraphs2: [
        "This is distinct from a Test Pass Rate (Passed test cases ÷ Executed test cases × 100), which measures QUALITY of a build, not the DEGREE of automation. Other common metrics include Automation ROI (cost savings vs. investment), Defect Leakage (defects that escaped to a later phase or to production), and Execution Time Reduction achieved through automation."
      ]
    },
    {
      heading: "3.8 CI/CD & Continuous Testing",
      paragraphs: [
        "In modern delivery pipelines, automated tests are triggered automatically as part of Continuous Integration/Continuous Deployment (Jenkins, Azure DevOps Pipelines, GitHub Actions). This is called Continuous Testing, and it operationalizes the Agile principle of 'shift-left' — testing as early and as often as possible, so feedback on code quality arrives in minutes, not weeks."
      ]
    }
  ],
  quiz: [
    { id: "FT3-Q1", type: "mcq", question: "In defect management, which term specifically describes the IMPACT of a defect on system functionality?", options: ["Priority", "Severity", "Status", "Root Cause"], answer: 1, explanation: "Severity measures the functional impact of a defect — how badly the system is broken — independent of how urgently it needs fixing (Priority)." },
    { id: "FT3-Q2", type: "tf", question: "Severity and Priority always carry the same value for a given defect.", options: ["True", "False"], answer: 1, explanation: "False — Severity (impact) and Priority (urgency) are independent dimensions. A defect can be high severity/low priority or low severity/high priority." },
    { id: "FT3-Q3", type: "msq", question: "Select ALL of the following that are valid stages in a typical defect life cycle.", options: ["New", "Assigned", "Retest", "Deferred", "Compiled", "Closed"], answer: [0, 1, 2, 3, 5], explanation: "New, Assigned, Retest, Deferred, and Closed are all real defect life cycle statuses. 'Compiled' is a build/development term, not a defect status." },
    { id: "FT3-Q4", type: "mcq", question: "A defect that fully crashes the application, but only occurs in a rarely-used administrative report, would most likely be classified as:", options: ["High Severity, Low Priority", "Low Severity, High Priority", "High Severity, High Priority", "Low Severity, Low Priority"], answer: 0, explanation: "The functional impact is severe (a crash = High Severity), but because so few users are affected, it is unlikely to be fixed urgently (Low Priority)." },
    { id: "FT3-Q5", type: "tf", question: "Test automation is generally most beneficial for stable, repetitive test cases such as regression suites.", options: ["True", "False"], answer: 0, explanation: "Correct — stable, repetitive, high-value regression scenarios are the textbook ideal candidate for automation." },
    { id: "FT3-Q6", type: "mcq", question: "Which framework structures automated tests so the same script can execute against many different data sets pulled from an external source?", options: ["Modular Framework", "Data-Driven Framework", "Linear (Record & Playback)", "Page Object Model"], answer: 1, explanation: "A Data-Driven Framework separates test logic from test data, enabling one script to run repeatedly against many input sets." },
    { id: "FT3-Q7", type: "msq", question: "Select ALL elements typically found in a well-formed test case.", options: ["Test Case ID", "Preconditions", "Test Steps", "Expected Result", "Server IP Address", "Actual Result / Status"], answer: [0, 1, 2, 3, 5], explanation: "ID, Preconditions, Steps, Expected Result, and Actual Result/Status are all core test case components. A server IP address is environment configuration, not part of the test case itself." },
    { id: "FT3-Q8", type: "tf", question: "The Page Object Model is a design pattern used to improve automation maintainability by separating page interactions from test logic.", options: ["True", "False"], answer: 0, explanation: "Correct — POM isolates locators and page interactions into dedicated classes, so a UI change requires updating one place instead of every test script." },
    { id: "FT3-Q9", type: "mcq", question: "What is the primary purpose of a Requirement Traceability Matrix (RTM)?", options: ["To track defect severity trends over time", "To map requirements to test cases and ensure full coverage", "To measure automation return on investment", "To schedule test execution cycles"], answer: 1, explanation: "The RTM's core purpose is coverage assurance — mapping every requirement forward to at least one test case." },
    { id: "FT3-Q10", type: "mcq", question: "What is the primary goal of integrating automated tests into a CI/CD pipeline (Continuous Testing)?", options: ["To replace manual testing entirely", "To delay testing until after production deployment", "To provide fast, continuous feedback on code quality as changes are made", "To eliminate the need for a test plan"], answer: 2, explanation: "Continuous Testing operationalizes the 'shift-left' principle — automated tests run on every change to give the team rapid feedback, not to eliminate testing roles or planning." }
  ]
}
];
