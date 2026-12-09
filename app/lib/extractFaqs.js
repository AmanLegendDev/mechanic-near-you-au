/*
 * Builds FAQ schema items from a blog's HTML content.
 *
 * Finds the first <h2> whose text mentions "FAQ" or
 * "Frequently asked questions", then takes every <h3> after it that
 * ends with "?" as a question, and the text of the paragraphs and
 * list items below it as the answer, until the next <h2>.
 */

const ENTITIES = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&ndash;": "–",
  "&mdash;": "—",
  "&rsquo;": "’",
  "&lsquo;": "‘",
  "&rdquo;": "”",
  "&ldquo;": "“",
  "&hellip;": "…",
};

function toText(html) {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|li)>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;|&#\d+;/gi, (entity) => {
      if (ENTITIES[entity]) return ENTITIES[entity];
      const code = entity.match(/^&#(\d+);$/);
      return code ? String.fromCharCode(Number(code[1])) : entity;
    })
    .replace(/ /g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractFaqsFromContent(content) {
  if (!content || typeof content !== "string") {
    return [];
  }

  const h2Regex = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  let faqStart = -1;
  let match;

  while ((match = h2Regex.exec(content))) {
    const heading = toText(match[1]).toLowerCase();

    if (/\bfaqs?\b|frequently asked questions/.test(heading)) {
      faqStart = match.index + match[0].length;
      break;
    }
  }

  if (faqStart === -1) {
    return [];
  }

  // The FAQ section ends at the next <h2>, or at the end of the content
  const rest = content.slice(faqStart);
  const nextH2 = rest.search(/<h2\b/i);
  const section = nextH2 === -1 ? rest : rest.slice(0, nextH2);

  const parts = section.split(/<h3\b[^>]*>/i).slice(1);
  const faqs = [];

  for (const part of parts) {
    const end = part.search(/<\/h3>/i);

    if (end === -1) continue;

    const question = toText(part.slice(0, end));
    const answer = toText(part.slice(end + 5));

    if (question.endsWith("?") && question.length > 5 && answer.length > 10) {
      faqs.push({ question, answer });
    }
  }

  return faqs;
}
