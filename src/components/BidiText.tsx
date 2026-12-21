import { Fragment } from 'react';

interface BidiTextProps {
  text: string;
}

/**
 * Isolates Latin/English phrases and math formulas inside Hebrew RTL prose using <bdi dir="ltr">
 * so parentheses, hyphens, slashes, and commas never flip visually.
 */
const LTR_RUN_REGEX =
  /([A-Za-z][A-Za-z0-9'/\-\s+.,=:!?]*[A-Za-z0-9'!?]|[A-Za-z0-9]+\s*=\s*[A-Za-z0-9\s+\-*/]+)/g;

export function BidiText({ text }: BidiTextProps) {
  const parts: Array<{ value: string; ltr: boolean }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LTR_RUN_REGEX)) {
    const start = match.index ?? 0;
    let matched = match[0];

    // Trim trailing spaces/punctuation that belong to the surrounding Hebrew sentence
    const trailingMatch = matched.match(/[\s.,;:!?)]+$/);
    if (trailingMatch) {
      matched = matched.slice(0, -trailingMatch[0].length);
    }

    if (!matched) continue;

    if (start > lastIndex) {
      parts.push({ value: text.slice(lastIndex, start), ltr: false });
    }
    parts.push({ value: matched, ltr: true });
    lastIndex = start + matched.length;
  }

  if (lastIndex < text.length) {
    parts.push({ value: text.slice(lastIndex), ltr: false });
  }

  if (parts.length === 0) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, idx) =>
        part.ltr ? (
          <bdi key={idx} dir="ltr" className="ltr-inline">
            {part.value}
          </bdi>
        ) : (
          <Fragment key={idx}>{part.value}</Fragment>
        )
      )}
    </>
  );
}
