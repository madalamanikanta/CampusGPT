// Helper to extract text from uploaded PDF buffer using pdf-parse

import pdfParse from "pdf-parse";

export async function extractTextFromPDF(buffer) {
  try {
    const data = await pdfParse(buffer);
    // data.text contains extracted text
    return data.text || "";
  } catch (err) {
    console.error("PDF parse error:", err);
    return "";
  }
}
