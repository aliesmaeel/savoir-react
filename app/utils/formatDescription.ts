const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const hasHtmlBlocks = (value: string) =>
  /<(p|br|ul|ol|li|div|h[1-6]|strong|b|em|i)\b/i.test(value);

const isBulletLine = (line: string) => /^[•\-\*]\s+/.test(line);

const isSectionHeading = (line: string) =>
  /^(Property Details|Community Highlights|About Us|Key Features|Amenities|Description)\s*:?\s*$/i.test(
    line
  ) || /^[A-Z][A-Za-z0-9 &/|-]{1,40}:\s*$/.test(line);

/**
 * Turns plain-text property descriptions (newlines + • bullets) into
 * readable HTML. Passes through content that already contains HTML tags.
 */
export const formatDescriptionHtml = (raw: string | null | undefined): string => {
  if (!raw) return "";

  const trimmed = raw.trim();
  if (!trimmed) return "";

  if (hasHtmlBlocks(trimmed)) {
    return trimmed;
  }

  const lines = trimmed.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;

    const text = escapeHtml(paragraphLines.join(" ").replace(/\s+/g, " ").trim());
    if (text) {
      blocks.push(`<p>${text}</p>`);
    }

    paragraphLines = [];
  };

  const flushList = () => {
    if (listItems.length === 0) return;

    blocks.push(
      `<ul>${listItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    );
    listItems = [];
  };

  for (const line of lines) {
    const text = line.trim();

    if (!text) {
      flushList();
      flushParagraph();
      continue;
    }

    if (isBulletLine(text)) {
      flushParagraph();
      listItems.push(text.replace(/^[•\-\*]\s+/, "").trim());
      continue;
    }

    flushList();

    if (isSectionHeading(text)) {
      flushParagraph();
      const heading = text.replace(/:\s*$/, "");
      blocks.push(`<p><strong>${escapeHtml(heading)}</strong></p>`);
      continue;
    }

    // "About Us: some text..." on one line
    const inlineHeading = text.match(
      /^(Property Details|Community Highlights|About Us|Key Features|Amenities)\s*:\s*(.+)$/i
    );
    if (inlineHeading) {
      flushParagraph();
      blocks.push(
        `<p><strong>${escapeHtml(inlineHeading[1])}:</strong> ${escapeHtml(inlineHeading[2])}</p>`
      );
      continue;
    }

    paragraphLines.push(text);
  }

  flushList();
  flushParagraph();

  return blocks.join("");
};

export const DESCRIPTION_PROSE_CLASS =
  "CormorantGaramond text-[14px] font-normal leading-[165%] tracking-[0.01em] text-[#050505] lg:text-[18px] [&_p]:mb-[14px] [&_p:last-child]:mb-0 [&_ul]:mb-[14px] [&_ul]:list-disc [&_ul]:pl-[22px] [&_ul:last-child]:mb-0 [&_li]:mb-[6px] [&_li:last-child]:mb-0 [&_strong]:font-semibold [&_b]:font-semibold";
