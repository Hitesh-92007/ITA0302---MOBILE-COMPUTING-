// build_all_docs.mjs — Generates Task01..Task12 folders, answer.md, per-task DOCX, and consolidated DOCX
import fs from "fs";
import path from "path";
import { DocxDocument } from "./docx_writer.mjs";
import { TASKS_PART1 } from "./tasks_content_part1.mjs";
import { TASKS_PART2 } from "./tasks_content_part2.mjs";

const BASE = "C:/Users/Hitesh/.gemini/antigravity/scratch/ITA0302_Assignment_1_Hitesh_C";
const PLOTS = path.join(BASE, "Supporting_Files", "Plots");
const SIM_OUT = path.join(BASE, "Supporting_Files", "Simulation_Outputs");
const REPORT_DIR = path.join(BASE, "Report");

fs.mkdirSync(REPORT_DIR, { recursive: true });

const ALL_TASKS = [...TASKS_PART1, ...TASKS_PART2];

function taskToMarkdown(t) {
  const lines = [];
  lines.push(`# ${t.title} (${t.marks} Marks)`);
  lines.push("");
  lines.push(`**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing`);
  lines.push(`**Focus:** ${t.subtitle}`);
  lines.push("");

  for (const sec of t.sections) {
    lines.push(`## ${sec.heading}`);
    lines.push("");
    if (sec.paragraphs) {
      for (const p of sec.paragraphs) {
        lines.push(p);
        lines.push("");
      }
    }
    if (sec.bullets) {
      for (const b of sec.bullets) {
        lines.push(`- **${b.prefix}**${b.text}`);
      }
      lines.push("");
    }
    if (sec.table) {
      lines.push(`| ${sec.table.headers.join(" | ")} |`);
      lines.push(`| ${sec.table.headers.map(() => "---").join(" | ")} |`);
      for (const r of sec.table.rows) {
        lines.push(`| ${r.join(" | ")} |`);
      }
      lines.push("");
    }
    if (sec.code) {
      lines.push("```text");
      lines.push(sec.code);
      lines.push("```");
      lines.push("");
    }
  }

  if (t.images && t.images.length > 0) {
    lines.push("## Embedded Diagrams & Plots");
    lines.push("");
    for (const im of t.images) {
      lines.push(`- \`Supporting_Files/${im.file}\` — ${im.caption}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderTaskIntoDocx(doc, t) {
  doc.addTaskBar(t.title, `${t.marks} Marks`);
  doc.addParagraph(t.subtitle, "Scope: ");

  let inlineDone = false;
  for (const sec of t.sections) {
    doc.addHeading(sec.heading);
    if (sec.paragraphs) {
      for (const p of sec.paragraphs) {
        doc.addParagraph(p);
      }
    }
    if (sec.bullets) {
      for (const b of sec.bullets) {
        doc.addBullet(b.text, b.prefix);
      }
    }
    if (sec.table) {
      doc.addTable(sec.table.headers, sec.table.rows);
    }
    if (sec.code) {
      doc.addCodeBlock(sec.code);
    }
    if (sec.images_inline && t.images) {
      for (const im of t.images) {
        doc.addImage(path.join(PLOTS, im.file), im.caption);
      }
      inlineDone = true;
    }
  }

  if (!inlineDone && t.images) {
    for (const im of t.images) {
      doc.addImage(path.join(PLOTS, im.file), im.caption);
    }
  }
}

// 1. Build per-task folders, markdown, supporting files, and individual DOCX
for (const t of ALL_TASKS) {
  const taskDir = path.join(BASE, t.id);
  const taskReportDir = path.join(taskDir, "Report");
  const taskSuppDir = path.join(taskDir, "Supporting_Files");
  fs.mkdirSync(taskReportDir, { recursive: true });
  fs.mkdirSync(taskSuppDir, { recursive: true });

  // Copy task-relevant plots
  if (t.images) {
    for (const im of t.images) {
      const src = path.join(PLOTS, im.file);
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(taskSuppDir, im.file));
    }
  }

  // Copy relevant CSV data to Task03, Task08, Task09, Task12
  const csvMap = {
    Task03: ["task3_offered_loads.csv", "task3_reuse_sir.csv", "task3_link_budget.csv", "task3_analytical_calculations.csv"],
    Task08: ["task8_tc1_tunnel.csv", "task8_tc2_boarding_gate.csv", "task8_tc3_unit_outage.csv", "execution_transcript.txt"],
    Task09: ["task9_simulation_results.csv", "task3_analytical_calculations.csv"],
    Task12: ["task12_fog_comparison.csv"]
  };
  if (csvMap[t.id]) {
    for (const f of csvMap[t.id]) {
      const src = path.join(SIM_OUT, f);
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(taskSuppDir, f));
    }
  }

  fs.writeFileSync(path.join(taskDir, "answer.md"), taskToMarkdown(t), "utf8");

  const statusText = [
    `# Evidence Status – ${t.id}`,
    "",
    `- **Student:** HITESH C (Register No: 192524005)`,
    `- **Course:** ITA0302 (ITA03) – Mobile Computing`,
    `- **Simulation Platform:** R 4.6.2 (2026-10-29), deterministic seed \`192524005\``,
    `- **Value Labelling:** Analytical Erlang-B / SIR / Link Budget values are explicitly marked **[Calculated]**; Monte Carlo & discrete-time network outputs are marked **[Simulated]**; Task 4 pre-run expectations are marked **[Predicted]**.`,
    `- **Generated Diagrams / Data:** ${t.images ? t.images.map((x) => x.file).join(", ") : "Tables & analytical derivations embedded directly."}`
  ].join("\n");
  fs.writeFileSync(path.join(taskSuppDir, "Evidence_Status.md"), statusText, "utf8");

  const tDoc = new DocxDocument(`SIMATS ENGINEERING  |  ITA0302 Mobile Computing  |  ${t.id}  |  HITESH C (192524005)`);
  tDoc.addBanner(
    "SIMATS ENGINEERING — SAVEETHA INSTITUTE OF MEDICAL AND TECHNICAL SCIENCES",
    `ITA0302 (ITA03) – MOBILE COMPUTING  |  ASSIGNMENT 1 – CO1 (${t.id})`,
    [
      "Student Name: HITESH C    |    Register No: 192524005",
      "Topic: Engineer a Multi-Layer Cellular Solution for an International Airport and its High-Speed Expressway Corridor"
    ]
  );
  renderTaskIntoDocx(tDoc, t);
  const perTaskDocx = path.join(taskReportDir, `ITA0302_${t.id}_Report.docx`);
  tDoc.save(perTaskDocx);
  console.log(`Created ${perTaskDocx}`);
}

// 2. Build Consolidated Master Word Report
const fullDoc = new DocxDocument("SIMATS ENGINEERING  |  ITA0302 (ITA03) – Mobile Computing  |  Assignment 1 – CO1  |  HITESH C (192524005)");
fullDoc.addBanner(
  "SIMATS ENGINEERING — SAVEETHA INSTITUTE OF MEDICAL AND TECHNICAL SCIENCES",
  "ASSIGNMENT 1 – CO1 (INTRODUCTION TO MOBILE CELLULAR SYSTEMS)",
  [
    "Course Code: ITA0302 (ITA03)    |    Course Name: Mobile Computing",
    "Student Name: HITESH C    |    Register No: 192524005    |    Mode / Marks: Individual | 50 Marks",
    "Title: Engineer a Multi-Layer Cellular Solution for an International Airport and its High-Speed Expressway Corridor"
  ]
);

fullDoc.addHeading("Assignment Overview & Verification Metadata");
fullDoc.addParagraph(
  "This report presents the complete 12-task engineering solution (50 Marks) for a 40 km² cellular network covering an international airport (35 peak flights/hr, domestic & international terminals, cargo zone, apron, fire-and-rescue station), a 24 km access expressway carrying buses and cars at 120 km/h, and a 2.5 km cut-and-cover tunnel, scaling from 5,000 to 100,000 concurrent users."
);
fullDoc.addParagraph(
  "All analytical Erlang-B channel calculations, SIR reuse metrics, link budgets, discrete-time Monte Carlo simulations (R 4.6.2, seed = 192524005), 3 dedicated test cases (TC1–TC3), and Task 12 fog-delay core-failure resilience metrics were executed directly in Supporting_Files/Source_Code/sim_airport_corridor.R with outputs recorded in Supporting_Files/Simulation_Outputs/execution_transcript.txt.",
  "Reproducibility & Verification: "
);

fullDoc.addTable(
  ["Task", "Assessed Area", "Marks", "Key Deliverable Included"],
  [
    ["Task 1", "Multi-Layer Coverage Solutions (S1, S2, S3)", "5", "Architecture diagram (Fig 1.1), reuse & zone plans"],
    ["Task 2", "Capacity-Limiting Element", "2", "First-to-saturate bottleneck & 400-roamer burst"],
    ["Task 3", "Load, Channels and Link Budget", "6", "Erlang-B tables, D=R*sqrt(3N), SIR, Tunnel & Gate budgets"],
    ["Task 4", "Night / Weekday-Peak / Holiday-Rush Predictions", "4", "Pre-simulation predictions & radio mechanisms"],
    ["Task 5", "Capacity Expansion Path (5k -> 100k)", "3", "Phased scaling table & weekday vs. holiday verdict"],
    ["Task 6", "High-Speed & Inter-Switch Handoff (120 km/h)", "3", "MSC (Fig 6.1), dwell time 1.65s/2.25s, pseudocode"],
    ["Task 7", "Radio Interface, Protocol Stack & Roaming", "4", "Logical channel map, Uu/S1/S6a stack (Fig 7.1), emergency trace"],
    ["Task 8", "Evaluation Experiment (TC1, TC2, TC3)", "4", "R 4.6.2 seeded setup & 3 test cases (Fig 8.1)"],
    ["Task 9", "Tabulate & Plot Results", "3", "Calc vs. Sim table, 3 multi-load plots (Figs 9.1–9.3)"],
    ["Task 10", "Discrepancy Analysis", "4", "Task 4 vs. Task 9 audit & drive/walk test scope"],
    ["Task 11", "Finalise & Justify Solution", "4", "S3+ selection, BOM, power/maintenance, limitation"],
    ["Task 12", "Design Challenge: Fog Delay + Core Failure", "8", "Modify+Redesign architecture (Figs 12.1–12.2), validation plan"]
  ]
);

for (const t of ALL_TASKS) {
  fullDoc.addPageBreak();
  renderTaskIntoDocx(fullDoc, t);
}

const fullDocxPath = path.join(REPORT_DIR, "ITA0302_Assignment_1_Report_Hitesh_C.docx");
fullDoc.save(fullDocxPath);
console.log(`Created consolidated report: ${fullDocxPath}`);

// 3. Write README.md, References.md, Assignment_Instructions.txt
const readme = `# ITA0302 (ITA03) – Mobile Computing | Assignment 1 (CO1)

- **Student:** HITESH C
- **Register Number:** 192524005
- **Course:** ITA0302 (ITA03) – Mobile Computing
- **Assignment Title:** Engineer a Multi-Layer Cellular Solution for an International Airport and its High-Speed Expressway Corridor
- **Repository Target Path:** \`ASSIGNMENTS/ASSIGNMENT 1\`

## Directory Structure

- \`Report/\`: Consolidated submission report (\`ITA0302_Assignment_1_Report_Hitesh_C.docx\` and \`.pdf\`).
- \`Task01/\` through \`Task12/\`: Per-task folders, each containing:
  - \`answer.md\`: Full technical response for that task.
  - \`Report/ITA0302_TaskXX_Report.docx\` & \`.pdf\`: Standalone formatted task report.
  - \`Supporting_Files/\`: Task-specific diagrams, plots, CSV calculations, and \`Evidence_Status.md\`.
- \`Supporting_Files/Source_Code/\`: Reproducible R 4.6.2 simulator (\`sim_airport_corridor.R\`) and diagram generator (\`generate_diagrams.R\`).
- \`Supporting_Files/Simulation_Outputs/\`: Exact CSV tables and \`execution_transcript.txt\` (seed \`192524005\`).
- \`Supporting_Files/Plots/\`: 300-DPI technical architecture diagrams and performance charts.

## Reproducibility

\`\`\`powershell
Rscript Supporting_Files/Source_Code/sim_airport_corridor.R
Rscript Supporting_Files/Source_Code/generate_diagrams.R
\`\`\`
`;

const refs = `# References – ITA0302 Assignment 1 (CO1)

1. 3GPP TS 23.122 – *Non-Access-Stratum (NAS) functions related to Mobile Station (MS) in idle mode* (PLMN selection and international roaming procedures).
2. 3GPP TS 36.300 / TS 36.331 – *E-UTRA and E-UTRAN Overall Description & RRC Protocol Specification* (PRACH, Event A3 handover, Access Class Barring, RRC Connection Re-establishment).
3. 3GPP TS 23.401 – *GPRS Enhancements for E-UTRAN Access* (S1-MME, S1-Flex MME pooling, S6a HSS interface, emergency bearer QoS QCI-1 / ARP-1).
4. Theodore S. Rappaport, *Wireless Communications: Principles and Practice*, 2nd Edition (Cellular frequency reuse $D = R\\sqrt{3N}$, SIR analysis, Erlang-B trunking theory, indoor/tunnel link budgets).
5. Jochen Schiller, *Mobile Communications*, 2nd Edition (GSM Um/Abis/A interfaces, HLR/VLR/AuC/EIR, MAHO and inter-MSC handover).
6. R Core Team (2026), *R version 4.6.2 (2026-10-29)* – Analytical Erlang-B computation, Monte Carlo discrete-time network simulation, and 300-DPI diagram/plot generation.
`;

const instr = `SIMATS ENGINEERING - ITA0302 (ITA03) MOBILE COMPUTING - ASSIGNMENT 1 (CO1)
Student: HITESH C | Register No: 192524005 | Total Marks: 50
Scenario: International Airport (35 flights/hr, 40 km^2) + 24 km Expressway (120 km/h) + 2.5 km Tunnel.
User Growth: 5,000 -> 20,000 -> 50,000 -> 100,000 concurrent users.
Tasks 1-11 (42 Marks) + Task 12 Design Challenge: Fog Delay (25,000 stranded 6 hrs) + Core Failure (300 km backup) (8 Marks).
`;

fs.writeFileSync(path.join(BASE, "README.md"), readme, "utf8");
fs.writeFileSync(path.join(BASE, "References.md"), refs, "utf8");
fs.writeFileSync(path.join(BASE, "Assignment_Instructions.txt"), instr, "utf8");
console.log("All task packages, markdown files, and DOCX reports generated.");
