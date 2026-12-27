import { tokenise } from "./tokens.ts";

export type Doc = {
  id: string;
  /** Text per field. A list is a set of separate passages, any of which can be the snippet. */
  fields: Record<string, string | readonly string[]>;
};

export type Options = {
  /** How much one occurrence in each field counts. */
  weights: Record<string, number>;
  /** Fields the snippet may come from, best first. */
  snippetFrom: readonly string[];
  aliases?: Record<string, string>;
  /** Term saturation and length normalisation. */
  k1?: number;
  b?: number;
};

export type Part = { text: string; match: boolean };
export type Hit = {
  id: string;
  score: number;
  /** The share of the score that came from each field. They add up to `score`. */
  byField: Record<string, number>;
  snippet: Part[];
};
export type Search = (query: string, limit?: number) => Hit[];

const list = (value: string | readonly string[]) => (typeof value === "string" ? [value] : value);

export function createSearch(docs: readonly Doc[], options: Options): Search {
  const { weights, snippetFrom, aliases = {}, k1 = 1.2, b = 0.4 } = options;
  const fields = Object.keys(weights);

  // term -> document index -> occurrences per field
  const postings = new Map<string, Map<number, number[]>>();
  const lengths = docs.map((doc, d) =>
    fields.map((field, f) => {
      const tokens = list(doc.fields[field] ?? []).flatMap((text) => tokenise(text, aliases));
      for (const { term } of tokens) {
        let byDoc = postings.get(term);
        if (!byDoc) postings.set(term, (byDoc = new Map()));
        let counts = byDoc.get(d);
        if (!counts) byDoc.set(d, (counts = fields.map(() => 0)));
        counts[f]++;
      }
      return tokens.length;
    }),
  );
  const average = fields.map((_, f) => lengths.reduce((sum, l) => sum + l[f], 0) / docs.length || 1);

  /** The word being typed also matches the words it begins. */
  const expand = (term: string, last: boolean) =>
    last && term.length > 1 ? [...postings.keys()].filter((key) => key.startsWith(term)) : postings.has(term) ? [term] : [];

  return (query, limit = 10) => {
    const words = [...new Set(tokenise(query, aliases, true).map((t) => t.term))];
    const groups = words.map((word, i) => expand(word, i === words.length - 1));
    const wanted = new Set(groups.flat());
    const found = new Map<number, { score: number; byField: number[]; words: number }>();

    for (const group of groups) {
      // A typed prefix is one word to the reader, so its completions share one count and one rarity.
      const merged = new Map<number, number[]>();
      for (const term of group) {
        for (const [d, counts] of postings.get(term)!) {
          const sum = merged.get(d) ?? fields.map(() => 0);
          merged.set(d, sum.map((n, f) => n + counts[f]));
        }
      }
      const idf = Math.log(1 + (docs.length - merged.size + 0.5) / (merged.size + 0.5));
      for (const [d, counts] of merged) {
        // BM25F: weight and combine the fields first, then saturate once.
        const parts = counts.map((n, f) => (weights[fields[f]] * n) / (1 - b + (b * lengths[d][f]) / average[f]));
        const total = parts.reduce((x, y) => x + y, 0);
        const score = (idf * total) / (k1 + total);
        const entry = found.get(d) ?? { score: 0, byField: fields.map(() => 0), words: 0 };
        entry.score += score;
        entry.words += 1;
        parts.forEach((part, f) => (entry.byField[f] += (score * part) / total));
        found.set(d, entry);
      }
    }

    return [...found]
      .sort(([d1, x], [d2, y]) => y.words - x.words || y.score - x.score || d1 - d2)
      .slice(0, limit)
      .map(([d, { score, byField }]) => ({
        id: docs[d].id,
        score,
        byField: Object.fromEntries(fields.map((field, f) => [field, byField[f]])),
        snippet: snippet(docs[d], wanted),
      }));
  };

  function snippet(doc: Doc, wanted: Set<string>): Part[] {
    const passages = snippetFrom.flatMap((field) => list(doc.fields[field] ?? []));
    let best = passages[0] ?? "";
    let most = 0;
    for (const passage of passages) {
      const distinct = new Set(tokenise(passage, aliases).filter((t) => wanted.has(t.term)).map((t) => t.term)).size;
      if (distinct > most) [best, most] = [passage, distinct];
    }
    const parts: Part[] = [];
    let at = 0;
    for (const { term, start, end } of tokenise(best, aliases)) {
      if (!wanted.has(term)) continue;
      if (start > at) parts.push({ text: best.slice(at, start), match: false });
      parts.push({ text: best.slice(start, end), match: true });
      at = end;
    }
    if (at < best.length) parts.push({ text: best.slice(at), match: false });
    return parts;
  }
}
