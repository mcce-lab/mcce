export const THESIS_KIT_DOC_NAME = "Thesis Kit Guide";

/** Matches the doc by name, so a rename in Drive has to keep these words. */
export const THESIS_KIT_DOC_PATTERN = /^Thesis Kit Guide/u;

/** The folder the guide lives in. It covers both parts, and Part A comes first. */
export const THESIS_KIT_DOC_COURSE = "CENG695A";

/** Column widths in pixels, for a page 624 pixels wide between its margins. */
export const TWO_COLUMN_WIDTHS = [204, 420] as const;
export const THREE_COLUMN_WIDTHS = [136, 188, 300] as const;
export const SKILL_COLUMN_WIDTHS = [188, 136, 300] as const;

export const KIT_REQUIREMENT_ROWS: string[][] = [
  [
    "Windows",
    "The report engine drives Word on Windows. macOS and Linux are not supported, but the report can be edited from any computer in Word for the web.",
  ],
  [
    "Desktop Microsoft Word",
    "Tested with Microsoft 365. Office 2016 or later should work but is untested. The free Word for the web can edit the report in between, but it cannot replace desktop Word.",
  ],
  [
    'Python 3.11 or later, from <a href="https://www.python.org/downloads/windows/">python.org</a>',
    "Install it with the py launcher. Check it in PowerShell with `py --version`.",
  ],
  [
    '<a href="https://claude.com/product/claude-code">Claude Code</a>',
    "The agent that runs the skills. It is a separate product with its own account and plan.",
  ],
  [
    '<a href="https://git-scm.com/downloads/win">Git for Windows</a> (recommended)',
    "Keeps the history of your thesis, in a private repository if you want one.",
  ],
];

export interface KitStep {
  outcome: string;
  skills: string[];
  title: string;
}

export const PART_A_STEPS: KitStep[] = [
  {
    outcome:
      "Three to five candidates, each checked against recent papers and the program's topic checks. You choose, and take the one-page summaries to your first supervisor meeting.",
    skills: ["ideate"],
    title: "Find a topic",
  },
  {
    outcome:
      "A dated record of the meeting, the questions still open, and your supervisor's decisions kept as rules the other skills follow.",
    skills: ["supervisor"],
    title: "Agree it with your supervisor",
  },
  {
    outcome:
      "A proposal in the program's sections, with two to four research questions and its first checked sources.",
    skills: ["proposal"],
    title: "Write the proposal",
  },
  {
    outcome:
      "Papers searched, screened, and filed, notes with exact numbers and pages, a gap list, and a survey report. This is the base of Chapter 4.",
    skills: ["literature"],
    title: "Review the literature",
  },
  {
    outcome:
      "Drafts written from your checked sources: introduction, problem statement, background, related work, and non-technical aspects.",
    skills: ["write"],
    title: "Draft Chapters 1 to 5",
  },
  {
    outcome:
      "The preliminary design for Chapter 6, with diagrams that keep a record of what they were made from.",
    skills: ["write", "figures"],
    title: "Draft the preliminary design",
  },
  {
    outcome:
      "The drafts placed in the CCE template by Word itself, with styles, captions, cross-references, and the reference list, then audited against the template.",
    skills: ["report"],
    title: "Build the report",
  },
  {
    outcome:
      "Every reference and every cited sentence checked against its source, in a dated report.",
    skills: ["audit"],
    title: "Check it before you send it",
  },
  {
    outcome:
      "Your supervisor's notes answered with edits you agree to, and a before-and-after table to send back.",
    skills: ["revise"],
    title: "Answer the notes",
  },
];

export const PART_B_STEPS: KitStep[] = [
  {
    outcome:
      "An experiment plan written before the runs, every run recorded, failed ones too, and results tables made from the runs.",
    skills: ["experiments"],
    title: "Run the experiments",
  },
  {
    outcome:
      "Plots made by scripts from the recorded runs, in the template's font and size.",
    skills: ["figures"],
    title: "Make the figures",
  },
  {
    outcome:
      "The detailed design, the implementation and results, and the conclusion, with every result checked against its run.",
    skills: ["write"],
    title: "Write Chapters 6 to 8",
  },
  {
    outcome:
      "The finished report in the template, with its references checked and the last notes answered.",
    skills: ["report", "audit", "revise"],
    title: "Finish the report",
  },
];

export const WEEKLY_STEP: KitStep = {
  outcome:
    "The week's summary with its evidence, which doubles as the agenda for your next meeting, then a record of what was decided.",
  skills: ["progress", "supervisor"],
  title: "Every week, in both parts",
};

export const KIT_PRESENTATION_NOTE =
  "The kit has no skill for the presentation yet, in either part, so plan time to prepare the slides yourselves.";

export const KIT_TROUBLESHOOTING: string[][] = [
  [
    "A `/thesis` command is not found",
    "Restart Claude Code in the same folder and try again.",
  ],
  [
    "A command fails with a Python or Word error",
    "Run `/thesis:doctor`. It checks Windows, Python, the packages, Word, and Git, and gives the fixes.",
  ],
  [
    "The report is locked or cannot be changed",
    "Close it in Word, then run the command again.",
  ],
  [
    "You are not sure what comes next",
    "Run `/thesis:status`. It says where the thesis stands and what is left for the current part.",
  ],
  [
    "The kit was updated and the workspace is older",
    "Your workspace keeps working. `/thesis:status` says when there is something to add.",
  ],
];

export const THESIS_STUDY_TIPS = [
  "Read the <b>Kickoff Session</b> in <b>Lectures</b> and the course syllabus first. They set out what each part must deliver.",
  "Write in the official Word file in <b>Templates</b> from the start. Moving text into it later costs time.",
  "Confirm rules, dates, and the template version with your supervisor, since they can change between years.",
];
