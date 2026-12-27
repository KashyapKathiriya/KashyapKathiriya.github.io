/** `file` names public/shots/<file>-light-<width>.webp, and -dark- when `dark` is set. */
export type Shot = { file: string; dark?: boolean; alt: string; caption?: string };

export type Project = {
  /** Used in the address: /projects/<slug>/ */
  slug: string;
  name: string;
  /** Follows the name in the page title, so a search result says what the project is. */
  tagline: string;
  year: number;
  /** One sentence, shown on the home page. */
  summary: string;
  /** Large cards on the home page. The rest are rows. */
  featured?: boolean;
  stack: string[];
  /** Deployed address. Leave out until the site is really live. */
  live?: string;
  /** Public repository. Leave out if it is private. */
  code?: string;
  cover: Shot;
  /** Three figures you can back up from the code or a recorded measurement. */
  facts: { value: string; label: string }[];
  problem: string;
  /** The path a request or a piece of data takes, in order. */
  flow: { name: string; does: string }[];
  /** The hard parts: what was decided and why. */
  decisions: { title: string; text: string }[];
  limits: string;
  more?: Shot;
};

/** To add a site: copy one entry and run `npm run shots`. Order here is order on the page. */
export const projects: Project[] = [
  {
    slug: "totumforge",
    name: "TotumForge",
    tagline: "274 browser-based tools",
    year: 2026,
    featured: true,
    summary: "274 tools for code, text, PDFs, images and media that run in your browser, with no file uploads by default.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Workers", "WebGL", "Playwright"],
    live: "https://totumforge-app.vercel.app",
    code: "https://github.com/KashyapKathiriya/totumforge-app",
    cover: { file: "totumforge", dark: true, alt: "TotumForge home page with the JSON formatter running on an example" },
    facts: [
      { value: "274", label: "tools" },
      { value: "12", label: "categories" },
      { value: "210", label: "tool pages generated from declarations" },
    ],
    problem:
      "Formatting JSON or merging two PDFs usually means a different website each time, and many of them want your file on their server. TotumForge puts those jobs in one place and does the work on your device.",
    flow: [
      { name: "Visual layer", does: "Draws each tool page from its declaration" },
      { name: "Bridge", does: "Lists, runs and cancels tools" },
      { name: "Worker pool", does: "Two to four web workers" },
      { name: "Engine", does: "The tools, with no React or DOM" },
    ],
    decisions: [
      { title: "One job, one worker", text: "Each engine job gets its own worker from the pool, so a stuck job can be ended without touching the others." },
      { title: "Cancel at once, clean up after", text: "Cancelling answers the page immediately. The worker then gets 250 ms to stop and be reused before it is terminated." },
      { title: "Outside connections blocked", text: "The security policy blocks outside connections. Only one small worker file, with its own policy, can reach the AI model you choose to connect." },
      { title: "Custom tools in a sandbox", text: "Code you write runs in a worker inside a sandboxed frame with no network, so it cannot read saved data or freeze the app." },
    ],
    limits: "Offline use covers only the pages you have already opened. The optional AI tools send text to the model you connect, after you agree.",
    more: { file: "totumforge-2", dark: true, alt: "TotumForge list of all 274 tools with its category menu", caption: "All tools, by category" },
  },
  {
    slug: "quarry",
    name: "Quarry",
    tagline: "developer docs search engine",
    year: 2026,
    featured: true,
    summary: "A search engine for six developer documentation sets, with the crawler, index and ranking written from scratch.",
    stack: ["TypeScript", "Node.js", "BM25F", "PageRank"],
    cover: { file: "quarry", dark: true, alt: "Quarry results for “useEffect cleanup” with a preview of the first result" },
    facts: [
      { value: "65,676", label: "searchable sections" },
      { value: "3.9 ms", label: "95th percentile query time, in process" },
      { value: "0.827", label: "MRR@10 on 44 held-out queries" },
    ],
    problem:
      "Answers are spread across MDN, React, Next.js, TypeScript, Node.js and Python docs, and a long reference page is a poor answer. Quarry searches all six at once and returns the section, not the page.",
    flow: [
      { name: "Crawler and adapters", does: "Read the docs, obeying robots.txt" },
      { name: "Index writer", does: "Compressed postings in blocks of 128" },
      { name: "Search core", does: "Retrieves, then reranks" },
      { name: "HTTP API", does: "Versioned JSON with a cache" },
      { name: "Web client", does: "One client of that API" },
    ],
    decisions: [
      { title: "Skip what cannot win", text: "Block-Max WAND skips any block of postings whose best possible score is too low to make the results. A test checks it against exhaustive scoring on 200 random queries." },
      { title: "Combine fields before saturating", text: "BM25F adds title, heading and body counts first, so a word that appears in all three is not rewarded three times." },
      { title: "Cheap first, careful second", text: "Retrieval picks about 100 candidates. Only those get the slower checks for word proximity, exact titles and PageRank." },
      { title: "No libraries at run time", text: "There is no search library, database or web framework, so every step can be read, measured and changed." },
    ],
    limits: "The index cannot be updated in place, so any change means a rebuild. The test queries were written for this project, so the scores compare rankings and are not an independent benchmark.",
  },
  {
    slug: "holdwater",
    name: "Holdwater",
    tagline: "contradiction checker for notes",
    year: 2026,
    featured: true,
    summary: "Paste study notes and see where they contradict each other, checked by a logic solver in the browser.",
    stack: ["TypeScript", "SAT solver", "Vite", "SVG", "Vitest"],
    cover: { file: "holdwater", dark: true, alt: "Holdwater showing two notes about E. coli colliding on a transit-style map" },
    facts: [
      { value: "600", label: "random formulas checked against brute force" },
      { value: "141", label: "lines of code in the solver" },
      { value: "0", label: "AI models, servers or accounts" },
    ],
    problem:
      "Notes can contradict themselves across several sentences that each look fine alone. A checker that guesses at unclear English would raise false alarms, so Holdwater shows how it read each sentence and refuses the rest.",
    flow: [
      { name: "Parser", does: "A strict subset of English, or a reason why not" },
      { name: "Grounding", does: "Expands rules over the things named" },
      { name: "SAT solver", does: "Decides whether all of it can be true" },
      { name: "Explainer", does: "Smallest clash and the steps to it" },
      { name: "Map and quiz", does: "Draws the clash as colliding lines" },
    ],
    decisions: [
      { title: "Refuse, don't guess", text: "The parser rejects sentences it cannot read exactly and says why, because one wrong reading could invent a contradiction." },
      { title: "A solver small enough to ship", text: "It uses clause learning (CDCL) with watched literals. Z3 was the alternative, at about 41 MB and with special hosting headers." },
      { title: "Show the smallest clash", text: "Sentences are removed one at a time until every one left is needed, then the chain of reasoning is rebuilt step by step." },
    ],
    limits: "Reading English is the weak link: on unseen encyclopedia text it could read 4 of 55 sentences. It works best on short, plain notes.",
  },
  {
    slug: "assay",
    name: "Assay",
    tagline: "search ranking lab",
    year: 2026,
    summary: "A lab for Quarry that shows why each result ranks where it does, and measures what changing the weights does.",
    stack: ["TypeScript", "Node.js", "Server-Sent Events", "SVG"],
    cover: { file: "assay", alt: "Assay with ranking weight sliders and each result's score split into coloured parts" },
    facts: [
      { value: "88", label: "hand-judged queries, half held out" },
      { value: "8", label: "weights to adjust live" },
      { value: "4", label: "ranking methods compared" },
    ],
    problem:
      "A search score is hard to question when you only see the final order, and a tweak that fixes one query can quietly break others. Assay shows the arithmetic and scores every change on the same set of queries.",
    flow: [
      { name: "Browser", does: "Sliders, comparisons and scoreboard" },
      { name: "Assay server", does: "Shares, caches and paces requests" },
      { name: "Quarry API", does: "Ranks with the weights it is sent" },
    ],
    decisions: [
      { title: "A second client, on purpose", text: "Assay reaches Quarry only over HTTP and shares no code. That showed what the API was missing: weights per request, explanations and the defaults." },
      { title: "Failures are never cached", text: "Identical searches share one request in flight. If it fails it is dropped, so a brief outage does not stick." },
      { title: "Patient with a sleeping host", text: "Rate limits and wake-ups are retried, honouring Retry-After. Evaluations send four requests at a time and stream their progress." },
    ],
    limits: "The right answers were judged by hand while building Quarry. Once you tune against the held-out half, it no longer tells you anything.",
    more: { file: "assay-2", alt: "Assay scoreboard comparing TF-IDF, BM25, BM25F and Quarry's full ranking", caption: "The scoreboard, measured on 88 queries" },
  },
  {
    slug: "hookscope",
    name: "Hookscope",
    tagline: "webhook capture and replay",
    year: 2026,
    summary: "Captures webhooks at a private URL, shows them live, and lets you edit and resend them to your own server.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Server-Sent Events", "Zod", "Vitest"],
    cover: { file: "hookscope", dark: true, alt: "Hookscope with a captured Stripe webhook open, showing its JSON body and headers" },
    facts: [
      { value: "3", label: "signature schemes: GitHub, Stripe, Shopify" },
      { value: "5", label: "delivery attempts, with growing delays" },
      { value: "40", label: "test cases on replay safety" },
    ],
    problem:
      "Webhooks come from someone else's server, so a failed one is hard to inspect or repeat. A tool that resends them to any address can also be used to attack private networks, so replay has to be locked down.",
    flow: [
      { name: "Webhook sender", does: "Stripe, GitHub or anything else" },
      { name: "Capture route", does: "Limits, cleans and stores" },
      { name: "Postgres", does: "Requests and the delivery queue" },
      { name: "Dashboard", does: "Live over Server-Sent Events" },
      { name: "Forwarder", does: "Retries to your server" },
    ],
    decisions: [
      { title: "Replay that cannot reach inside", text: "Every DNS answer must be a public address, the connection is pinned to the one that was checked, and redirects are never followed. That blocks DNS rebinding." },
      { title: "The queue is a Postgres table", text: "A request and its delivery job commit together. Workers claim jobs with SKIP LOCKED and a 30-second lease, so work from a crashed one is picked up again." },
      { title: "A live log with no gaps", text: "Row ids are assigned before commit, so a reader could skip one. A lock per endpoint makes them appear in order." },
      { title: "Your session stays yours", text: "The app's own cookie is removed before a request is stored, or an endpoint's owner could read a visitor's session." },
    ],
    limits: "There is no always-on worker. Retries run after a capture, while a dashboard is open or on a schedule, so they can be late.",
  },
  {
    slug: "rolesift",
    name: "Rolesift",
    tagline: "engineering job aggregator",
    year: 2026,
    summary: "Collects engineering openings from company job boards every hour, merges repeats and scores each against your skills.",
    stack: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Zod", "GitHub Actions"],
    code: "https://github.com/KashyapKathiriya/rolesift",
    cover: { file: "rolesift", dark: true, alt: "Rolesift home page listing engineering roles read from company boards" },
    facts: [
      { value: "51", label: "company boards read" },
      { value: "7,620", label: "openings in one full run" },
      { value: "65", label: "skills recognised" },
    ],
    problem:
      "Openings are spread over separate company boards, and one role is often posted once per city. “Remote” also tends to hide a country restriction.",
    flow: [
      { name: "Job boards", does: "Greenhouse, Lever and Ashby" },
      { name: "Hourly worker", does: "Parses, merges and alerts" },
      { name: "Postgres", does: "Roles, searches and accounts" },
      { name: "Fastify API", does: "Typed from its OpenAPI document" },
      { name: "Next.js web", does: "Talks only to the API" },
    ],
    decisions: [
      { title: "An outage closes nothing", text: "A failed fetch leaves jobs open, and a board that suddenly turns up empty counts as broken. A bad hour cannot wipe the listings." },
      { title: "One role, not one per city", text: "Company, title without its location, and the start of the description are hashed together, so city reposts become one result and one alert." },
      { title: "Scores you can read", text: "Fixed rules return a five-part breakdown. Roles far above your level are capped at 50, so matching skills cannot hide the seniority gap." },
      { title: "All of a board or none of it", text: "Each board syncs in one transaction, and Zod rejects formats that have changed, so readers never see half an update." },
    ],
    limits: "It reads only companies that use Greenhouse, Lever or Ashby.",
  },
  {
    slug: "wakeline",
    name: "Wakeline",
    tagline: "cookieless web analytics",
    year: 2026,
    summary: "Website analytics without cookies: one small script, a collector on Cloudflare Workers and a separate dashboard.",
    stack: ["TypeScript", "React", "Hono", "Cloudflare Workers", "D1", "Playwright"],
    code: "https://github.com/KashyapKathiriya/wakeline",
    cover: { file: "wakeline", dark: true, alt: "Wakeline overview with demo data, showing visitor flow from source to page to outcome", caption: "Shown with demo data" },
    facts: [
      { value: "1.7 kB", label: "tracking script, gzipped" },
      { value: "0", label: "cookies set" },
      { value: "12", label: "accessibility scans in the browser tests" },
    ],
    problem:
      "Common analytics recognise people with cookies or stored ids, which can require a consent banner. Page addresses can also carry private tokens into the reports.",
    flow: [
      { name: "Your site", does: "Loads one small script" },
      { name: "Collector", does: "Hono on Cloudflare Workers" },
      { name: "D1", does: "Raw visits, then daily summaries" },
      { name: "Dashboard", does: "Static React app" },
    ],
    decisions: [
      { title: "An identity that expires", text: "A visitor is a keyed hash of site, address and browser under a random daily salt. The salt is later deleted, so the hash cannot be recomputed." },
      { title: "Redact twice", text: "The browser and the collector both strip queries, fragments and id-like path parts, so a token is caught even if one side misses it." },
      { title: "Built around a write budget", text: "D1's free plan counts rows written, so the traffic tables have no row ids and no extra indexes." },
      { title: "Summaries that agree", text: "Live queries and daily summaries share the same SQL, and a test compares results before and after the raw rows are deleted." },
    ],
    limits: "It cannot measure returning visitors. Totals over several days add up daily visitors, so one person can count more than once.",
    more: { file: "wakeline-2", dark: true, alt: "Wakeline journeys, following visits from the first page to the fourth", caption: "Journeys, with demo data" },
  },
  {
    slug: "sentleaf",
    name: "Sentleaf",
    tagline: "revocable PDF links",
    year: 2026,
    summary: "Send a PDF as a link you can take back, and see how long each page was on screen.",
    stack: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "PDF.js", "Playwright"],
    code: "https://github.com/KashyapKathiriya/doclink",
    cover: { file: "sentleaf", alt: "Sentleaf report saying which page of a proposal the reader spent longest on", caption: "Shown with a sample document" },
    facts: [
      { value: "10 s", label: "between checks that an open link is still valid" },
      { value: "2 MB", label: "parts, with access rechecked before each" },
      { value: "15", label: "API tests against a real Postgres" },
    ],
    problem:
      "You cannot take back an emailed attachment, or tell whether it was read. A signed storage link is little better, because it keeps working until it expires.",
    flow: [
      { name: "Browser", does: "Reader and sender pages" },
      { name: "Next.js web", does: "Passes /api through, so cookies stay first-party" },
      { name: "Fastify API", does: "Rechecks the link on every request" },
      { name: "Postgres", does: "Records and the PDFs themselves" },
    ],
    decisions: [
      { title: "Revoking works mid-download", text: "Files have no address of their own. The link is checked again on every request and before each part of a running download." },
      { title: "Only real opens count", text: "Loading the page records nothing. A view needs a button press, so mail scanners and link previews do not show up as readers." },
      { title: "Timing that survives retries", text: "The browser sends running totals and the server keeps the larger, so a repeated message changes nothing." },
      { title: "Uploads are opened first", text: "Every PDF is parsed, and any with scripts, embedded files or launch actions is rejected and deleted." },
    ],
    limits: "Revoking cannot recall what was already sent. Reading times come from the reader's browser, so they can be faked.",
    more: { file: "sentleaf-2", alt: "The page a Sentleaf reader sees before opening a document, saying what the sender will learn", caption: "What the reader sees first" },
  },
  {
    slug: "tastescape",
    name: "Tastescape",
    tagline: "3D map of stories",
    year: 2026,
    summary: "A 3D map of 440 stories placed by taste, where readers mark favourites, add their own and get suggestions.",
    stack: ["JavaScript", "WebGL 2", "Cloudflare Workers", "D1"],
    cover: { file: "tastescape", alt: "Tastescape's terrain map, with stories such as Spirited Away and Hyperion as labelled peaks" },
    facts: [
      { value: "440", label: "stories in the starting catalog" },
      { value: "7", label: "taste scales per story" },
      { value: "130,321", label: "points in the terrain" },
    ],
    problem:
      "Genre labels and star ratings say little about what a story feels like. Tastescape scores taste apart from quality, and taste alone decides where a story stands.",
    flow: [
      { name: "Atlas", does: "Catalog, ratings and your camp" },
      { name: "Terrain", does: "WebGL 2 renderer and camera" },
      { name: "Worker API", does: "Limits, moderation and accounts" },
      { name: "Rating engine", does: "Scores and suggestions from any rubric" },
      { name: "D1", does: "Stories and ratings" },
    ],
    decisions: [
      { title: "One loud rating cannot move a mountain", text: "Each scale uses the median across readers, and the starting estimate counts as one voice." },
      { title: "Every story keeps its summit", text: "Crowded points are pushed apart before the land is built, with spacing that shrinks as the map fills." },
      { title: "Near-duplicates ask first", text: "Titles are compared by a cleaned-up key and then by shared letter pairs. A close match has to be confirmed before a new story is added." },
      { title: "Accounts without an email", text: "A random 128-bit key signs you in, and the server keeps only its hash. A lost key cannot be recovered." },
    ],
    limits: "The starting scores are Claude's estimates and are labelled that way. Keys are free to make, so a determined person could skew ratings.",
  },
];
