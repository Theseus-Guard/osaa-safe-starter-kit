// CommonJS bridge so that packages which `require("html-minifier-terser")`
// (Docusaurus bundler, html-webpack-plugin) use the maintained, patched
// `html-minifier` package instead of the unpatched html-minifier-terser.
// html-minifier 5.x is ESM-only and its `minify()` is async, which matches
// html-minifier-terser's contract.
//
// html-minifier-terser options that html-minifier 5 renamed or dropped are
// mapped here so the callers keep the behaviour they ask for.
function mapOptions(options) {
  if (!options) {
    return options;
  }
  const {
    removeScriptTypeAttributes: removeScript,
    removeStyleLinkTypeAttributes: removeStyleLink,
    sortClassName,
    ...rest
  } = options;
  if ((removeScript || removeStyleLink) && rest.removeDefaultTypeAttributes === undefined) {
    rest.removeDefaultTypeAttributes = true;
  }
  if (sortClassName !== undefined && rest.sortClassNames === undefined) {
    rest.sortClassNames = sortClassName;
  }
  return rest;
}

function minify(input, options) {
  return import("html-minifier").then((mod) => mod.minify(input, mapOptions(options)));
}

module.exports = { minify };
