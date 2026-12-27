import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { getSeo, indexablePaths, renderSeoTags, SITE_URL } from "./lib/seo";

export { indexablePaths, SITE_URL };

export function render(path: string) {
  const seo = getSeo(path);
  return {
    title: seo.title,
    head: renderSeoTags(seo),
    body: renderToString(
      <Router ssrPath={path}>
        <App />
      </Router>,
    ),
  };
}
