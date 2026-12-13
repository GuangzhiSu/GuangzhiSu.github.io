module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  // Classes added at runtime by third-party libraries loaded from a CDN
  // (not present in _site), e.g. Leaflet tooltips on the Nantong map.
  safelist: {
    standard: [/^leaflet-/],
    greedy: [/leaflet-/],
  },
};
