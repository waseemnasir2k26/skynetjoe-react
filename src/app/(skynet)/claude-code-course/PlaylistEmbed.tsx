"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// The playlist embed returns 404 until the first video is public
// (2026-11-28 14:00 UTC). Show a link card until just after that moment.
const EMBED_FROM_MS = Date.parse("2026-11-28T14:05:00Z");

export default function PlaylistEmbed({
  embedUrl,
  playlistUrl,
  thumbSrc,
}: {
  embedUrl: string;
  playlistUrl: string;
  thumbSrc: string;
}) {
  // Server and first client render both show the card (no hydration mismatch);
  // the effect swaps in the player once the release time has passed.
  const [live, setLive] = useState(false);

  useEffect(() => {
    const check = () => {
      if (Date.now() >= EMBED_FROM_MS) {
        setLive(true);
        return true;
      }
      return false;
    };
    if (check()) return;
    const id = window.setInterval(() => {
      if (check()) window.clearInterval(id);
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        background: "var(--cream-2)",
        border: "1px solid var(--border)",
      }}
    >
      {live ? (
        <iframe
          src={embedUrl}
          title="Claude Code for Real Business: full course playlist"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      ) : (
        <a
          href={playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the Claude Code for Real Business playlist on YouTube. Starts 28 November."
          style={{ position: "absolute", inset: 0, display: "block" }}
        >
          <Image
            src={thumbSrc}
            alt="Episode 1 thumbnail: Can Claude build this?"
            fill
            sizes="(min-width: 896px) 896px, 100vw"
            style={{ objectFit: "cover" }}
          />
          <span
            style={{
              position: "absolute",
              left: 12,
              bottom: 12,
              padding: "8px 14px",
              background: "var(--terracotta-aa)",
              color: "var(--cream-3)",
              fontWeight: 700,
              fontSize: 15,
              borderRadius: 2,
            }}
          >
            Starts 28 November
          </span>
        </a>
      )}
    </div>
  );
}
