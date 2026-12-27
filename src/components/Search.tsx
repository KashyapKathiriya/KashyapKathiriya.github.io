"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSearch } from "@/engine/index";
import { docs, entries } from "@/data/search-docs";
import { site } from "@/data/site";

const search = createSearch(docs, {
  weights: { name: 4, stack: 2.5, text: 1 },
  snippetFrom: ["text"],
  aliases: { postgres: "postgresql", ts: "typescript", js: "javascript", websocket: "websockets", sse: "events" },
});

const EXAMPLES = ["PostgreSQL", "queue", "WebGL", "ranking", "security"];

export function Search() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const typed = query.trim().toLowerCase();
  // "next js" means Next.js, not Next plus JavaScript.
  const hits = typed ? search(query.replace(/\b(next|node)\s+js\b/gi, "$1"), 5) : [];
  const skill = site.skills.flatMap((s): readonly string[] => s.items).find((s) => s.toLowerCase() === typed);
  const count = !typed
    ? ""
    : hits.length
      ? `${hits.length} result${hits.length > 1 ? "s" : ""}`
      : skill
        ? `${skill} is in my skills, but no write-up here mentions it.`
        : "Nothing matches that.";

  return (
    <div className="search" role="search">
      <label htmlFor="q">Search my work</label>
      <input
        id="q"
        type="search"
        value={query}
        placeholder="Try PostgreSQL or queue"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setQuery("");
          if (e.key === "Enter" && hits.length) router.push(entries[hits[0].id].href);
        }}
      />
      <div className="chips">
        {EXAMPLES.map((word) => (
          <button key={word} type="button" aria-pressed={query === word} onClick={() => setQuery(query === word ? "" : word)}>
            {word}
          </button>
        ))}
      </div>
      <p className="count" role="status">{count}</p>
      {hits.length > 0 && (
        <ul className="results">
          {hits.map((hit) => {
            const entry = entries[hit.id];
            return (
              <li key={hit.id}>
                <Link href={entry.href}>
                  <span className="result-name">{entry.name}</span>
                  <span className="result-kind">{entry.kind}</span>
                  <span className="result-text">
                    {hit.snippet.some((part) => part.match) || !entry.stack.length
                      ? hit.snippet.map((part, i) => (part.match ? <mark key={i}>{part.text}</mark> : part.text))
                      : `Built with ${entry.stack.join(", ")}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <p className="note">
        Ranked in your browser by a small <a href="https://github.com/KashyapKathiriya/KashyapKathiriya.github.io/tree/main/src/engine">BM25F engine</a> written for this site.
      </p>
    </div>
  );
}
