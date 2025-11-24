// scheduleAgent: parse timetable/notice text into events.
// For MVP we have two modes:
// 1) If LLM is available, ask it to return JSON list of events.
// 2) Otherwise use a simple regex-based, line-by-line parser.

import { askLLM } from "../services/llmClient.js";

/**
 * parseTimetableTextToEvents(text)
 * - text: raw extracted text from PDF
 * - returns: array of { title, type, startTime, endTime, location, source }
 */
export async function parseTimetableTextToEvents(text) {
  // If no meaningful text return empty
  if (!text || text.trim().length === 0) return [];

  // Try LLM first
  const prompt = `You receive a college timetable/notice text. Parse it into JSON array of events.
Return ONLY valid JSON: an array of objects with fields:
"title", "type" (class|exam|other), "startTime" (ISO 8601), "endTime" (ISO 8601 or null), "location".
If a date/time is missing, skip that event. Limit to 100 events.

Example output:
[
  {"title":"DBMS Lecture","type":"class","startTime":"2025-11-10T09:00:00","endTime":"2025-11-10T10:00:00","location":"C-101"}
] 

Here is the text:
-----
${text}
-----`;

  const llmResp = await askLLM(prompt, { model: "gpt-4o-mini", max_tokens: 800 });
  if (llmResp) {
    // try to parse JSON out of LLM response
    try {
      const jsonStart = llmResp.indexOf("[");
      const jsonText = jsonStart >= 0 ? llmResp.slice(jsonStart) : llmResp;
      const parsed = JSON.parse(jsonText);
      // convert string dates to Date objects where appropriate
      return parsed.map((e) => ({
        title: e.title || "Untitled",
        type: e.type || "other",
        startTime: e.startTime ? new Date(e.startTime) : null,
        endTime: e.endTime ? new Date(e.endTime) : null,
        location: e.location || ""
      })).filter(e => e.startTime); // require startTime
    } catch (err) {
      console.warn("LLM output not JSON or parse failed, falling back to simple parser.");
    }
  }

  // Fallback simple parser: look for lines with day/time like "Mon 9:00-10:00 Subject (Room)"
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const events = [];

  const timeRangeRegex = /(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/;
  const dayDateRegex = /(\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b)/i;
  const dateRegex = /(\d{1,2}\/\d{1,2}\/\d{2,4})/;

  for (const line of lines) {
    // try time range
    const timeMatch = line.match(timeRangeRegex);
    const dateMatch = line.match(dateRegex);
    const dayMatch = line.match(dayDateRegex);
    // try to heuristically extract title and location
    let title = line;
    let location = "";
    const locMatch = line.match(/\b(Rm\.?|Room|C-|Block|Lab|Lab\.)\s*\w*\b/i);
    if (locMatch) location = locMatch[0];

    if (timeMatch && (dateMatch || dayMatch)) {
      // build a date for the nearest occurrence (if day provided -> next occurrence)
      let baseDate = new Date();
      if (dateMatch) {
        const parts = dateMatch[1].split("/");
        // guess dd/mm/yyyy or mm/dd — assume dd/mm if day>12 else mm/dd can't be sure; parse simply:
        let day = parseInt(parts[0], 10);
        let month = parseInt(parts[1], 10) - 1;
        let year = parts[2].length === 2 ? 2000 + parseInt(parts[2], 10) : parseInt(parts[2], 10);
        baseDate = new Date(year, month, day);
      } else if (dayMatch) {
        // find next weekday matching the name
        const target = ["sun","mon","tue","wed","thu","fri","sat"].indexOf(dayMatch[1].slice(0,3).toLowerCase());
        const now = new Date();
        const diff = (target + 7 - now.getDay()) % 7;
        baseDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
      }

      // parse time
      const [_, startStr, endStr] = timeMatch;
      const [sh, sm] = startStr.split(":").map(n => parseInt(n, 10));
      const [eh, em] = endStr.split(":").map(n => parseInt(n, 10));
      const startTime = new Date(baseDate);
      startTime.setHours(sh, sm, 0, 0);
      const endTime = new Date(baseDate);
      endTime.setHours(eh, em, 0, 0);

      // clean title by removing times/dates
      title = line.replace(timeRangeRegex, "").replace(dateRegex, "").replace(dayDateRegex, "").replace(locMatch?.[0] || "", "").trim();
      if (!title) title = "Class";

      events.push({
        title,
        type: "class",
        startTime,
        endTime,
        location
      });
    }
  }

  return events;
}
