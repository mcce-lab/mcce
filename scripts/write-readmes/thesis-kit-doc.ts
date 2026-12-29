import { THESIS_PARTS } from "../../src/config/thesis";
import {
  THESIS_KIT_FIRST_SESSION,
  THESIS_KIT_FOOTER_NOTE,
  THESIS_KIT_INSTALL_PLUGIN,
  THESIS_KIT_INSTALL_TERMINAL,
  THESIS_KIT_INTEGRITY,
  THESIS_KIT_LIMITS,
  THESIS_KIT_REPO_URL,
  THESIS_KIT_SECTIONS,
  THESIS_KIT_START_NOTE,
  THESIS_KIT_UPDATE,
} from "../../src/config/thesis-kit";
import { THESIS_KIT_PATH } from "../../src/config/thesis-paths";
import { readThesisKit } from "../../src/lib/thesis-kit/read";
import type { ThesisKitData } from "../../src/lib/thesis-kit/types";
import type { ReadmeContext } from "./context";
import { findCourseFolder } from "./context";
import {
  callout,
  codeBlock,
  codeText,
  heading,
  link,
  list,
  paragraph,
  table,
  wrapDocument,
} from "./html";
import { folderLink, readmeLink, sitePage } from "./sections";
import {
  KIT_PRESENTATION_NOTE,
  KIT_REQUIREMENT_ROWS,
  KIT_TROUBLESHOOTING,
  PART_A_STEPS,
  PART_B_STEPS,
  THESIS_KIT_DOC_COURSE,
  THESIS_KIT_DOC_NAME,
  TWO_COLUMN_WIDTHS,
  WEEKLY_STEP,
} from "./thesis-kit-config";
import {
  kitLinksTable,
  namedList,
  skillsTable,
  startPointsTable,
  stepsTable,
} from "./thesis-kit-sections";
import type { ReadmeDoc } from "./types";

const [PART_A, PART_B] = THESIS_PARTS;

function introSection(): string {
  return [
    heading(1, THESIS_KIT_DOC_NAME),
    paragraph(`<i>${PART_A.code} and ${PART_B.code} | LIU MCCE</i>`),
    paragraph(
      "agentic-thesis-kit is a free, open-source set of skills for Claude Code. It helps with the thesis from the first topic idea to the finished report in the CCE Word template, and every step ends with a check. This guide shows how to set it up and what to run at each stage."
    ),
    callout(
      `<b>${sitePage(THESIS_KIT_PATH, "Thesis kit on the MCCE site")}</b> has copy buttons for every command.<br><b>${link(THESIS_KIT_REPO_URL, "Source on GitHub")}</b> has the full documentation.`
    ),
    callout(
      "<b>The thesis stays your work.</b> The kit finds sources, checks claims, and keeps the format right. You make the choices and read everything it produces. Follow LIU's policy on AI use, and agree with your supervisor how you use it."
    ),
  ].join("");
}

function setupSection(): string {
  const setupLink = sitePage(
    `${THESIS_KIT_PATH}#${THESIS_KIT_SECTIONS.setup.id}`,
    "setup prompt"
  );
  return [
    heading(2, "What you need"),
    table(
      KIT_REQUIREMENT_ROWS.map((row) => row.map((cell) => codeText(cell))),
      ["Requirement", "Notes"],
      TWO_COLUMN_WIDTHS
    ),
    heading(2, "Set it up"),
    paragraph(
      `Follow the four steps below, or paste the ${setupLink} from the site into Claude Code and let it take you through them.`
    ),
    heading(3, "1. Make a folder for the thesis"),
    paragraph(
      "Create an empty folder on your computer and open it in Claude Code. Do not clone the kit's repository into it: the kit is installed once, and the thesis lives in its own folder."
    ),
    heading(3, "2. Install the kit"),
    paragraph("In Claude Code:"),
    codeBlock(THESIS_KIT_INSTALL_PLUGIN.lines),
    paragraph("Or in PowerShell:"),
    codeBlock(THESIS_KIT_INSTALL_TERMINAL.lines),
    heading(3, "3. Start the workspace"),
    codeBlock(THESIS_KIT_FIRST_SESSION.lines),
    paragraph(codeText(THESIS_KIT_START_NOTE)),
    heading(3, "4. Check the computer"),
    codeBlock(["/thesis:doctor"]),
    paragraph(
      "It checks Python, Word, and the packages the kit needs, and asks before it installs anything."
    ),
  ].join("");
}

function stagesSection(kit: ThesisKitData): string {
  return [
    heading(2, "Start wherever you are"),
    startPointsTable(kit),
    heading(2, `Part A (${PART_A.code}), step by step`),
    paragraph("What Part A has to deliver:"),
    list(PART_A.deliverables),
    stepsTable(kit, PART_A_STEPS),
    heading(2, `Part B (${PART_B.code}), step by step`),
    paragraph("What Part B has to deliver:"),
    list(PART_B.deliverables),
    stepsTable(kit, PART_B_STEPS),
    heading(2, WEEKLY_STEP.title),
    stepsTable(kit, [{ ...WEEKLY_STEP, title: "Report and record" }]),
    paragraph(KIT_PRESENTATION_NOTE),
  ].join("");
}

function referenceSection(kit: ThesisKitData): string {
  return [
    heading(2, "Every skill"),
    paragraph(
      'Type the command, or ask in plain words, such as "find papers on my topic".'
    ),
    skillsTable(kit),
    heading(2, THESIS_KIT_SECTIONS.integrity.title),
    namedList(THESIS_KIT_INTEGRITY),
    heading(2, THESIS_KIT_SECTIONS.limits.title),
    namedList(THESIS_KIT_LIMITS),
    heading(2, "If something goes wrong"),
    table(
      KIT_TROUBLESHOOTING.map((row) => row.map((cell) => codeText(cell))),
      ["Problem", "What to do"],
      TWO_COLUMN_WIDTHS
    ),
    paragraph(
      `Still stuck? ${link(`${THESIS_KIT_REPO_URL}/issues/new/choose`, "Open an issue on GitHub")}. Never paste anything from your real thesis into it.`
    ),
    heading(2, "Update the kit"),
    paragraph("In PowerShell:"),
    codeBlock(THESIS_KIT_UPDATE.lines),
    heading(2, "Links"),
    kitLinksTable(kit),
  ].join("");
}

export function buildThesisKitDoc(ctx: ReadmeContext): ReadmeDoc[] {
  const folder = findCourseFolder(ctx, THESIS_KIT_DOC_COURSE);
  if (!folder) {
    return [];
  }
  const kit = readThesisKit();
  const nav = [
    folderLink(folder.id, `${THESIS_KIT_DOC_COURSE} folder`),
    readmeLink(ctx, folder.id, "Course README"),
    sitePage(`/course/${THESIS_KIT_DOC_COURSE}`, "Course page"),
  ].filter(Boolean);

  const body = [
    introSection(),
    setupSection(),
    stagesSection(kit),
    referenceSection(kit),
    paragraph(nav.join(" | ")),
    paragraph(
      `<i>Written for version ${kit.version} of the kit. ${THESIS_KIT_FOOTER_NOTE}</i>`
    ),
  ].join("");

  return [
    {
      docId: ctx.thesisKitDocId,
      folderId: folder.id,
      html: wrapDocument(body),
      name: THESIS_KIT_DOC_NAME,
    },
  ];
}
