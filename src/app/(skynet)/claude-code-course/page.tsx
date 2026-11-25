import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import {
  SITE,
  WHATSAPP,
  mailtoLink,
  pageTitle,
  pageDescription,
} from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, organizationRef, personRef } from "@/lib/schema";
import { COURSE, COURSE_EPISODES } from "@/data/claude-code-course";
import PlaylistEmbed from "./PlaylistEmbed";

const PAGE_URL = `${SITE.url}/claude-code-course`;
const OG_IMAGE = `${SITE.url}/claude-code-course/og-ep01.jpg`;
const DESCRIPTION =
  "A free 11-part YouTube course by SkynetLabs. Learn how Claude Code does real business jobs, with a person approving every step that sends, pays, cancels or deletes.";

export const metadata: Metadata = {
  title: pageTitle("Claude Code for Real Business: Free Course"),
  description: pageDescription(DESCRIPTION),
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Claude Code for Real Business: free 11-part course",
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/claude-code-course/og-ep01.jpg",
        width: 1200,
        height: 675,
        alt: "Claude Code for Real Business, Episode 1: Can Claude build this?",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Code for Real Business: free 11-part course",
    description: DESCRIPTION,
    images: ["/claude-code-course/og-ep01.jpg"],
  },
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

const epLabel = (n: number) => (n === 11 ? "Bonus" : `Episode ${n}`);
const thumb = (n: number) =>
  `/claude-code-course/ep${String(n).padStart(2, "0")}.webp`;

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${PAGE_URL}#course`,
  name: COURSE.name,
  description: DESCRIPTION,
  url: PAGE_URL,
  inLanguage: "en",
  isAccessibleForFree: true,
  provider: organizationRef,
  author: personRef,
  image: OG_IMAGE,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    category: "Free",
    url: COURSE.playlistUrl,
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
    courseWorkload: "11 videos",
    instructor: personRef,
  },
  sameAs: [COURSE.playlistUrl],
};

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${COURSE.name}: episodes`,
  numberOfItems: COURSE_EPISODES.length,
  itemListElement: COURSE_EPISODES.map((e) => ({
    "@type": "ListItem",
    position: e.n,
    name: e.title,
    url: `${PAGE_URL}#episode-${e.n}`,
  })),
};

const crumbs = breadcrumbSchema([
  { name: "Home", url: SITE.url },
  { name: "Claude Code course", url: PAGE_URL },
]);

const mono = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: "0.16em",
  fontWeight: 600,
  color: "var(--terracotta-aa)",
} as const;

const primaryBtn = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "14px 24px",
  background: "var(--terracotta-aa)",
  color: "var(--cream-3)",
  fontWeight: 700,
  fontSize: 16,
  borderRadius: 2,
  textDecoration: "none",
} as const;

const ghostBtn = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "13px 22px",
  border: "1px solid var(--ink)",
  color: "var(--ink)",
  fontWeight: 600,
  fontSize: 15,
  borderRadius: 2,
  textDecoration: "none",
} as const;

export default function ClaudeCodeCoursePage() {
  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={listSchema} />
      <JsonLd data={crumbs} />
      <div
        style={{
          minHeight: "100vh",
          background: "var(--cream)",
          color: "var(--ink)",
          overflowX: "clip",
        }}
      >
        {/* Hero */}
        <section
          className="container-x px-6 pt-32 pb-12 md:pt-40"
          style={{
            background: "var(--cream-3)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="max-w-3xl">
            <div style={{ ...mono, marginBottom: 20 }}>
              Free course · 11 videos · YouTube
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(34px, 6vw, 60px)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.06,
                marginBottom: 18,
              }}
            >
              Claude Code for Real Business:{" "}
              <span style={{ color: "var(--terracotta-aa)" }}>
                free 11-part course
              </span>
            </h1>
            <p
              style={{
                fontSize: 18,
                color: "var(--ink-2)",
                lineHeight: 1.6,
                maxWidth: "58ch",
                marginBottom: 14,
              }}
            >
              We made this course to show how Claude Code handles real jobs for
              a small business. Each episode takes one job, such as a website, a
              client report or a customer inbox. You watch it built step by
              step, and you see where it can go wrong.
            </p>
            <p
              style={{
                fontSize: 18,
                color: "var(--ink-2)",
                lineHeight: 1.6,
                maxWidth: "58ch",
                marginBottom: 26,
              }}
            >
              It is for small-business owners and agency owners. You do not need
              to be a developer. Waseem Nasir, founder of SkynetLabs, teaches
              it. It is free.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={COURSE.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={primaryBtn}
              >
                Watch the playlist on YouTube
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#episodes" style={ghostBtn}>
                See all 11 episodes
              </a>
            </div>
            <p
              style={{
                fontSize: 15,
                color: "var(--ink-2)",
                marginTop: 18,
                lineHeight: 1.55,
                maxWidth: "58ch",
              }}
            >
              Episode 1 goes public on {formatDate(COURSE_EPISODES[0].liveDate)}{" "}
              at 22:00 WITA. Then one episode goes live each day, until{" "}
              {formatDate(COURSE_EPISODES[COURSE_EPISODES.length - 1].liveDate)}
              .
            </p>
          </div>
        </section>

        {/* Player */}
        <section className="container-x px-6 py-12">
          <div className="max-w-4xl">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(24px, 3.2vw, 32px)",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                marginBottom: 14,
              }}
            >
              The full playlist
            </h2>
            <PlaylistEmbed
              embedUrl={COURSE.embedUrl}
              playlistUrl={COURSE.playlistUrl}
              thumbSrc="/claude-code-course/ep01.webp"
            />
            <p style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 10 }}>
              The player switches on when Episode 1 goes public. Videos then appear as each one goes live.
            </p>
          </div>
        </section>

        {/* The rule */}
        <section className="container-x px-6 pb-12">
          <div
            className="max-w-4xl"
            style={{
              padding: "28px 24px",
              background: "var(--cream-2)",
              border: "1px solid var(--terracotta)",
              display: "flex",
              gap: 16,
              alignItems: "flex-start",
            }}
          >
            <ShieldCheck
              className="w-7 h-7 flex-shrink-0"
              style={{ color: "var(--terracotta-aa)" }}
              aria-hidden="true"
            />
            <div>
              <div style={{ ...mono, marginBottom: 8 }}>The course rule</div>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(20px, 2.6vw, 26px)",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  marginBottom: 8,
                }}
              >
                AI prepares the work. A person approves anything that sends,
                pays, cancels or deletes.
              </p>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--ink-2)",
                  lineHeight: 1.55,
                }}
              >
                Every episode follows this rule. It is how we run client work at
                SkynetLabs too.
              </p>
            </div>
          </div>
        </section>

        {/* Episodes */}
        <section
          id="episodes"
          className="container-x px-6 py-12 scroll-mt-24"
          style={{ background: "var(--cream-2)" }}
        >
          <div className="mb-10 max-w-2xl">
            <div style={{ ...mono, marginBottom: 8 }}>
              10 episodes + 1 bonus
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(26px, 3.4vw, 36px)",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                marginBottom: 10,
              }}
            >
              All 11 episodes
            </h2>
            <p
              style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55 }}
            >
              The videos are scheduled and not public yet. Each Watch button
              opens the playlist, so no link is dead before release.
            </p>
          </div>

          <ol
            className="grid gap-6 md:grid-cols-2"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {COURSE_EPISODES.map((e) => (
              <li
                key={e.n}
                id={`episode-${e.n}`}
                className="scroll-mt-24"
                style={{
                  background: "var(--cream-3)",
                  border: "1px solid var(--border)",
                  minWidth: 0,
                }}
              >
                <Image
                  src={thumb(e.n)}
                  alt={`Thumbnail for ${e.title}`}
                  width={960}
                  height={540}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <div style={{ padding: 22 }}>
                  <div
                    className="flex flex-wrap items-center gap-x-3 gap-y-1"
                    style={{ ...mono, marginBottom: 8 }}
                  >
                    <span>{epLabel(e.n)}</span>
                    <span
                      style={{ color: "var(--ink-2)", letterSpacing: "0.08em" }}
                    >
                      Live {formatDate(e.liveDate)}, {e.liveTimeWita} WITA
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 20,
                      fontWeight: 700,
                      lineHeight: 1.25,
                      letterSpacing: "-0.01em",
                      marginBottom: 10,
                    }}
                  >
                    {e.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      color: "var(--ink-2)",
                      lineHeight: 1.6,
                      marginBottom: 14,
                    }}
                  >
                    {e.intro}
                  </p>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      marginBottom: 6,
                    }}
                  >
                    You will learn
                  </div>
                  <ul
                    style={{
                      paddingLeft: 18,
                      margin: "0 0 16px",
                      fontSize: 14.5,
                      color: "var(--ink-2)",
                      lineHeight: 1.55,
                      listStyle: "disc",
                    }}
                  >
                    {e.learn.map((l) => (
                      <li key={l} style={{ marginBottom: 4 }}>
                        {l}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 items-center">
                    <a
                      href={COURSE.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        ...primaryBtn,
                        padding: "10px 18px",
                        fontSize: 14,
                      }}
                    >
                      Watch
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    {e.repo && (
                      <a
                        href={e.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--terracotta-aa)",
                          textDecoration: "underline",
                          textUnderlineOffset: 3,
                        }}
                      >
                        Free repo on GitHub
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Disclosures */}
        <section className="container-x px-6 py-12">
          <div className="max-w-3xl">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px, 3vw, 28px)",
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              What to know before you watch
            </h2>
            <ul
              style={{
                paddingLeft: 20,
                fontSize: 16,
                color: "var(--ink-2)",
                lineHeight: 1.65,
                listStyle: "disc",
              }}
            >
              <li style={{ marginBottom: 8 }}>
                The voice in the videos is an AI clone of Waseem&apos;s own
                voice.
              </li>
              <li style={{ marginBottom: 8 }}>
                The clients in the episodes are fictional examples with
                synthetic data. The one exception is the bonus episode, which
                shows one real Upwork search run.
              </li>
              <li>
                This course is unofficial. It is not affiliated with or endorsed
                by Anthropic.
              </li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="container-x px-6 pb-20">
          <div
            style={{
              padding: "48px 24px",
              textAlign: "center",
              background: "var(--terracotta-aa)",
              color: "var(--cream-3)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(26px, 4.4vw, 40px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                marginBottom: 12,
              }}
            >
              Want this built for your business?
            </h2>
            <p
              style={{
                fontSize: 17,
                maxWidth: "46ch",
                margin: "0 auto 26px",
                lineHeight: 1.6,
                opacity: 0.95,
              }}
            >
              We set up AI and automation for small businesses, with a person
              approving every important step. Tell us the job and we will reply.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                style={{
                  ...primaryBtn,
                  background: "var(--cream-3)",
                  color: "var(--terracotta-aa)",
                }}
              >
                Contact us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...ghostBtn,
                  borderColor: "var(--cream-3)",
                  color: "var(--cream-3)",
                }}
              >
                WhatsApp us
              </a>
              <a
                href={mailtoLink("Claude Code course")}
                style={{
                  ...ghostBtn,
                  borderColor: "var(--cream-3)",
                  color: "var(--cream-3)",
                }}
              >
                Email us
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
