// Static export for GitHub Pages. Pages cannot send custom headers, so the
// Content-Security-Policy is a <meta> tag in src/app/layout.tsx.
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
