import {
  THESIS_KIT_DEMO_URL,
  THESIS_KIT_REPO_URL,
  THESIS_KIT_START_POINTS,
} from "../../src/config/thesis-kit";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_RESOURCES_PATH,
} from "../../src/config/thesis-paths";
import type { ThesisNamedItem } from "../../src/lib/thesis/types";
import { formatSkillCommand } from "../../src/lib/thesis-kit/skill-command";
import type { ThesisKitData } from "../../src/lib/thesis-kit/types";
import type { ReadmeContext } from "./context";
import { code, codeText, heading, link, list, paragraph, table } from "./html";
import { docUrl, sitePage } from "./sections";
import type { KitStep } from "./thesis-kit-config";
import {
  SKILL_COLUMN_WIDTHS,
  THESIS_KIT_DOC_NAME,
  THREE_COLUMN_WIDTHS,
  TWO_COLUMN_WIDTHS,
} from "./thesis-kit-config";

function commands(kit: ThesisKitData, skills: string[]): string {
  return skills
    .map((skill) => code(formatSkillCommand(kit, skill)))
    .join("<br>");
}

export function stepsTable(kit: ThesisKitData, steps: KitStep[]): string {
  return table(
    steps.map((step, index) => [
      `<b>${steps.length > 1 ? `${index + 1}. ` : ""}${step.title}</b>`,
      commands(kit, step.skills),
      step.outcome,
    ]),
    ["Step", "Command", "What you end up with"],
    THREE_COLUMN_WIDTHS
  );
}

export function startPointsTable(kit: ThesisKitData): string {
  return table(
    THESIS_KIT_START_POINTS.map((point) => [
      `<b>${point.entry}</b>`,
      commands(kit, point.skills),
      point.detail,
    ]),
    ["Where you are", "Start with", "What happens"],
    THREE_COLUMN_WIDTHS
  );
}

export function skillsTable(kit: ThesisKitData): string {
  return table(
    kit.skills.map((skill) => [
      commands(kit, [skill.name]),
      skill.startsFrom ?? "",
      skill.givesYou ?? skill.description,
    ]),
    ["Command", "Starts from", "Gives you"],
    SKILL_COLUMN_WIDTHS
  );
}

export function namedList(items: ThesisNamedItem[]): string {
  return list(
    items.map(
      (item) =>
        `<b>${item.title}.</b> ${codeText(item.detail.replaceAll("this site's", "the MCCE site's"))}`
    )
  );
}

export function kitLinksTable(kit: ThesisKitData): string {
  return table(
    [
      [
        sitePage(THESIS_KIT_PATH, "Thesis kit page"),
        "The kit on the MCCE site, with copy buttons for every command and common questions",
      ],
      [
        link(THESIS_KIT_REPO_URL, "GitHub repository"),
        "The source, the full documentation, and the changelog",
      ],
      [
        link(THESIS_KIT_DEMO_URL, "Demo thesis"),
        "A complete fictional thesis made with the kit, to read before you start yours",
      ],
      [link(kit.release.url, "Latest release notes"), "What changed last"],
      [
        sitePage(THESIS_GUIDE_PATH, "Thesis guide"),
        "Eligibility, deliverables, grading, the chapters, and finding a topic",
      ],
      [
        sitePage(THESIS_RESOURCES_PATH, "Thesis resources"),
        "Other tools for each stage of the thesis",
      ],
    ],
    ["Link", "What you get"],
    TWO_COLUMN_WIDTHS
  );
}

/** The thesis courses' README section. The guide row waits until the doc exists. */
export function thesisSupportSection(ctx: ReadmeContext): string {
  const guide = ctx.thesisKitDocId
    ? [
        [
          `<b>${link(docUrl(ctx.thesisKitDocId), THESIS_KIT_DOC_NAME)}</b>`,
          "Set up the thesis kit and use it step by step through Part A and Part B",
        ],
      ]
    : [];
  return [
    heading(2, "Thesis guide and kit"),
    paragraph(
      `The ${link(THESIS_KIT_REPO_URL, "agentic-thesis-kit")} is a free, open-source set of Claude Code skills for this project. It checks topic ideas, finds and verifies sources, drafts chapters from them, and builds the report in the CCE Word template. The choices stay with you.`
    ),
    table(
      [
        ...guide,
        [
          sitePage(THESIS_GUIDE_PATH, "Thesis guide"),
          "How both parts run: eligibility, deliverables, grading, chapters, and finding a topic",
        ],
        [
          sitePage(THESIS_KIT_PATH, "Thesis kit"),
          "What the kit does, how to install it, and its limits",
        ],
        [
          sitePage(THESIS_RESOURCES_PATH, "Thesis resources"),
          "Tools for each stage, from the topic to the final presentation",
        ],
      ],
      ["Link", "What you get"],
      TWO_COLUMN_WIDTHS
    ),
  ].join("");
}
