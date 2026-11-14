"use client";

import { useState } from "react";

// Share the current post, plus a link to the blog RSS feed.
export default function BlogShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const open = (build: (url: string, text: string) => string) => {
    const url = window.location.href.split("#")[0];
    window.open(build(encodeURIComponent(url), encodeURIComponent(title)), "_blank", "noopener,width=640,height=560");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href.split("#")[0]); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked: nothing to do */ }
  };
  return <div className="blog-share" aria-label="Share this guide">
    <p className="eyebrow">Share</p>
    <div>
      <button onClick={() => open((url, text) => `https://wa.me/?text=${text}%20${url}`)}>WhatsApp</button>
      <button onClick={() => open(url => `https://www.facebook.com/sharer/sharer.php?u=${url}`)}>Facebook</button>
      <button onClick={() => open((url, text) => `https://twitter.com/intent/tweet?url=${url}&text=${text}`)}>X</button>
      <button onClick={() => open(url => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`)}>LinkedIn</button>
      <button onClick={copy} aria-live="polite">{copied ? "Link copied" : "Copy link"}</button>
      <a href="/blogs/rss.xml" target="_blank" rel="noreferrer">RSS</a>
    </div>
  </div>;
}
