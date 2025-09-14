const chrono = require("chrono-node");
const nlp = require("compromise");

function extractEstimate(text) {
  const reMin = /(\d+)\s*(min|mins|minute|minutes)/i;
  const reHour = /(\d+)\s*(h|hr|hrs|hour|hours)/i;
  let minutes = 0;
  const m1 = text.match(reMin);
  if (m1) minutes = parseInt(m1[1], 10);
  const m2 = text.match(reHour);
  if (m2) minutes += parseInt(m2[1], 10) * 60;
  return minutes;
}

function extractPriority(text) {
  const high = /\b(urgent|asap|now|high priority|high)\b/i;
  const med = /\b(medium|later)\b/i;
  if (high.test(text)) return "high";
  if (med.test(text)) return "medium";
  return "low";
}

function extractTags(text) {
  const tags = [];
  const tagRe = /#(\w+)/g;
  let m;
  while ((m = tagRe.exec(text)) !== null) tags.push(m[1]);
  // quick keyword tags
  const kws = [
    "email",
    "call",
    "meeting",
    "research",
    "bug",
    "design",
    "review",
    "write",
  ];
  const doc = nlp(text.toLowerCase());
  kws.forEach((k) => {
    if (text.toLowerCase().includes(k)) tags.push(k);
  });
  return Array.from(new Set(tags));
}

function removeMatchedPieces(text, pieces) {
  let out = text;
  pieces.forEach((p) => {
    if (!p) return;
    out = out.replace(p, "");
  });
  return out.trim();
}

function parseTask(text) {
  if (!text || !text.trim())
    return {
      title: "",
      notes: "",
      priority: "low",
      tags: [],
      estimateMinutes: 0,
    };
  // 1) find date/time with chrono
  const chronoResult = chrono.parse(text);
  let due = null;
  let dateText = "";
  if (chronoResult && chronoResult.length) {
    due = chronoResult[0].start ? chronoResult[0].start.date() : null;
    dateText = chronoResult[0].text;
  }
  // 2) estimate minutes
  const estimateMinutes = extractEstimate(text);
  // 3) priority
  const priority = extractPriority(text);
  // 4) tags
  const tags = extractTags(text);
  // 5) remove dateText, estimate phrases and tag markers to get title/notes
  const estimatePhrase = estimateMinutes
    ? estimateMinutes >= 60
      ? `${estimateMinutes / 60} hr`
      : `${estimateMinutes} min`
    : "";
  const tagMarker = text.match(/#\w+/g)?.join(" ") || "";
  const piecesToRemove = [dateText, estimatePhrase, tagMarker];
  let cleaned = removeMatchedPieces(text, piecesToRemove);
  // If cleaned still contains words like 'urgent' remove them
  cleaned = cleaned
    .replace(/\b(urgent|asap|now|high priority|high|medium|low)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  // Title: first sentence or first 60-80 chars
  let title = cleaned.split(/[.,\-—]/)[0].trim();
  if (!title) title = text.length > 80 ? text.slice(0, 80).trim() : text.trim();
  const notes = cleaned.slice(title.length).trim();
  return {
    title: title,
    notes: notes || "",
    due: due ? due.toISOString() : null,
    estimateMinutes: estimateMinutes || 0,
    priority,
    tags,
  };
}

module.exports = { parseTask };
