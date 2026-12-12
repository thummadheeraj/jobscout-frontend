// Pulls plain text out of an uploaded resume, entirely in the browser.
const MAX_BYTES = 5 * 1024 * 1024;

async function pdfText(file) {
  const pdfjs = await import("pdfjs-dist/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((it) => it.str).join(" "));
  }
  return pages.join("\n");
}

async function docxText(file) {
  const mammoth = await import("mammoth/mammoth.browser");
  const { value } = await (mammoth.default || mammoth).extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return value;
}

export async function extractText(file) {
  if (file.size > MAX_BYTES) throw new Error("That file is over 5 MB. Try a smaller one or paste the text.");
  const name = file.name.toLowerCase();
  let text;
  if (name.endsWith(".txt")) text = await file.text();
  else if (name.endsWith(".pdf")) text = await pdfText(file);
  else if (name.endsWith(".docx")) text = await docxText(file);
  else throw new Error("Use a PDF, DOCX or TXT file.");
  text = text.trim();
  if (text.length < 40) throw new Error("We could not read text from that file. If it is a scanned image, paste the text instead.");
  return text;
}
