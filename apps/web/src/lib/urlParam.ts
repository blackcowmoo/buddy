// Shared query-param <-> history sync for pages that mirror their open item
// into the URL (WordNuance.tsx's "?lesson=", ArticleQuiz.tsx's "?article=") so
// refreshing the detail view reopens that item and browser back/forward walks
// list <-> detail. A query param rather than a path segment because
// lib/route.ts resolves pages by pathname suffix ("/article?... still
// resolves to the article page) and the server's SPA fallback already serves
// index.html for it. Each page keeps its own state handling around these two
// calls.

export function readUrlParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key);
}

// `replace` swaps the URL in place for corrections (a stale id), while
// learner-driven open/back actions push real history entries.
export function writeUrlParam(key: string, id: string | null, replace = false): void {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(key, id);
  else url.searchParams.delete(key);
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
}
