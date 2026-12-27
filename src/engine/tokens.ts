export type Token = { term: string; start: number; end: number };

const STOP = new Set("a an and are as at be by for from has in into is it its of on one or so that the their them they this to was when which with your".split(" "));

/** Folds case, ".js" endings, plurals and aliases so that "webhooks" finds "webhook". */
export function normalise(word: string, aliases: Record<string, string>): string {
  let term = word.toLowerCase().replace(/\.js$/, "");
  term = aliases[term] ?? term;
  if (term.length > 4 && term.endsWith("ies")) term = `${term.slice(0, -3)}y`;
  else if (term.length > 4 && /[^su]s$/.test(term)) term = term.slice(0, -1);
  return term;
}

/** `keepLast` keeps a final stop word, which may be the start of a longer word still being typed. */
export function tokenise(text: string, aliases: Record<string, string>, keepLast = false): Token[] {
  const tokens: Token[] = [];
  for (const match of text.matchAll(/[\p{L}\p{N}]+(?:\.js\b)?[+#]*/gu)) {
    const term = normalise(match[0], aliases);
    const typing = keepLast && match.index + match[0].length === text.length;
    if (!STOP.has(term) || typing) tokens.push({ term, start: match.index, end: match.index + match[0].length });
  }
  return tokens;
}
