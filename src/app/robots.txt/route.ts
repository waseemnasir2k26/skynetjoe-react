import { SITE } from "@/lib/site";

// Shared rule body — every UA gets the same allow/disallow set so admin,
// and generic API routes stay off-limits everywhere (including LLM bots).
// `/api/llms-feed` is the AEO feed and stays explicitly allowed despite the
// generic `/api/` disallow (specific allow beats generic disallow per RFC 9309).
// /lp/ is NOT disallowed (2026-10-07): robots.txt blocks crawling, so a crawler
// could never see the pages' `noindex` meta and URLs that were linked
// elsewhere could still be indexed as bare URLs. Every /lp/* page carries
// `robots: { index: false, follow: false }` instead — keep it that way.
const DISALLOW = ["/admin", "/admin/", "/api/"];
const ALLOW = ["/", "/api/llms-feed"];

// Served by a route handler (not src/app/robots.ts) because Next's metadata
// robots type cannot emit the Content-Signal directive (contentsignals.org).
// Output is the same text Next generated before, plus that one line in every
// group (a named crawler reads only its own group, RFC 9309). ai-train is left
// unstated on purpose: that is an owner decision. 2026-12-24.
const CONTENT_SIGNAL = "search=yes, ai-input=yes";

// Order is kept from the old robots.ts. "*" first, then named crawlers:
// OpenAI, Anthropic, Perplexity, Google AI, Common Crawl, Microsoft, Apple,
// Meta, Mistral/Cohere, DuckDuckGo, Brave, Bytedance, You.com.
const USER_AGENTS = [
  "*",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "CCBot",
  "Bingbot",
  "msnbot",
  "Applebot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "FacebookBot",
  "cohere-ai",
  "MistralAI-User",
  "DuckDuckBot",
  "Bravebot",
  "Bytespider",
  "YouBot",
];

function group(userAgent: string, extra: string[] = []): string {
  return [
    `User-Agent: ${userAgent}`,
    ...extra,
    ...ALLOW.map((p) => `Allow: ${p}`),
    ...DISALLOW.map((p) => `Disallow: ${p}`),
    "",
  ].join("\n");
}

export const dynamic = "force-static";

export function GET(): Response {
  const body =
    USER_AGENTS.map((ua) => group(ua, [`Content-Signal: ${CONTENT_SIGNAL}`])).join("\n") +
    `\nHost: ${SITE.url}\nSitemap: ${SITE.url}/sitemap.xml\n`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // Short cache so a later robots change is not held by the CDN.
      "Cache-Control": "public, max-age=3600",
    },
  });
}
