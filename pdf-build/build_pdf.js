import { join } from "node:path";
import { promises as fs } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const WORKSPACE_DIR = "c:\\Users\\Shadow\\Documents\\heavenly-stein";
const BUILD_DIR = join(WORKSPACE_DIR, "pdf-build");
const SOURCE_MD = join(WORKSPACE_DIR, "stories", "publishable", "opportunity-knocks", "opportunity-knocks.md");
const TEMP_HTML = join(BUILD_DIR, "opportunity-knocks-temp.html");
const FINAL_HTML = join(BUILD_DIR, "opportunity-knocks.html");
const OUTPUT_PDF = "C:\\Users\\Shadow\\.gemini\\antigravity-ide\\brain\\f0026800-e20a-4ed4-9673-8999bfc75f42\\opportunity-knocks.pdf";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function run() {
  console.log("Step 1: Running pandoc to generate temp HTML...");
  
  try {
    await execFileAsync("pandoc", [
      SOURCE_MD,
      "-o", TEMP_HTML,
      "--standalone",
      "--metadata", "title=Opportunity Knocks",
      "--metadata", "author=Greg Lopez",
      "--css", "styles.css"
    ]);
    console.log("Temp HTML generated successfully.");
  } catch (error) {
    console.error("Pandoc failed:", error.message);
    process.exit(1);
  }

  console.log("Step 2: Inserting cover page and modifying HTML...");
  let html;
  try {
    html = await fs.readFile(TEMP_HTML, "utf-8");
  } catch (error) {
    console.error("Failed to read temp HTML:", error.message);
    process.exit(1);
  }
  
  // Create cover page HTML
  const coverHtml = `
<div class="cover-page">
  <div class="cover-content">
    <div class="cover-title">Opportunity Knocks</div>
    <div class="cover-subtitle">A Story of The Heavenly Stein</div>
    <div class="cover-divider"></div>
    <div class="cover-author">Greg Lopez</div>
    <div class="cover-publisher">Publisher: Greg Lopez</div>
  </div>
</div>
`;

  // Insert cover page after <body>
  const bodyIndex = html.indexOf("<body>");
  if (bodyIndex === -1) {
    console.error("Could not find <body> tag in HTML.");
    process.exit(1);
  }
  
  const insertPosition = bodyIndex + "<body>".length;
  html = html.slice(0, insertPosition) + coverHtml + html.slice(insertPosition);

  // Write modified HTML
  try {
    await fs.writeFile(FINAL_HTML, html, "utf-8");
    console.log("Final HTML with cover page generated.");
  } catch (error) {
    console.error("Failed to write final HTML:", error.message);
    process.exit(1);
  }

  console.log("Step 3: Printing HTML to PDF using MS Edge...");
  
  // Format the file URL for Edge
  const htmlFileUrl = `file:///${FINAL_HTML.replace(/\\/g, "/")}`;
  
  try {
    await execFileAsync(EDGE_PATH, [
      "--headless",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${OUTPUT_PDF}`,
      htmlFileUrl
    ]);
    console.log(`PDF successfully generated at: ${OUTPUT_PDF}`);
  } catch (error) {
    console.error("Edge PDF printing failed:", error.message);
    process.exit(1);
  }
}

await run();
