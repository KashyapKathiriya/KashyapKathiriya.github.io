/**
 * A small field-weighted search engine (BM25F). It knows nothing about this
 * site, React or the DOM, so any page can use it: give it documents, get
 * ranked hits with a score breakdown and a highlighted snippet.
 */
export { createSearch } from "./search.ts";
export type { Doc, Hit, Options, Part, Search } from "./search.ts";
