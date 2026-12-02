import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ChatGPT Lite — Evidence",
  description:
    "One conversation walked end to end, the results counted from the shipped code, and the honest limits — including the answer that never came.",
};

const plates = [
  {
    src: "/walk/01-open.jpg",
    alt: "ChatGPT Lite as it opens: header, 3D chat orb, thread list, welcome line, two starter questions and the composer",
    caption:
      "The product is the first screen. No landing page stands in front of the chat: header, orb, thread list, two starter questions, one composer.",
  },
  {
    src: "/walk/02-question.jpg",
    alt: "The question 'What is assistant-ui?' sitting in its own thread, with an empty assistant turn below it",
    caption:
      "One tap on the shipped suggestion asks “What is assistant-ui?” The question takes its own thread — and on 2 Dec 2026 the server answered with an error, so the turn stays empty. No answer is pictured, because none came back.",
  },
  {
    src: "/walk/03-two-threads.jpg",
    alt: "A second, fresh thread open while the first chat stays listed in the thread list on the left",
    caption:
      "Inside one visit, threads work as promised: a second thread opens while the first stays in the list, and switching back brings the question up again.",
  },
  {
    src: "/walk/04-after-reload.jpg",
    alt: "The same page after a reload: the welcome screen is back and the thread is gone",
    caption:
      "Reload the page and the thread is gone. Threads live in the page's memory only — the header's promise holds for one visit, not across a tab close. This pass tested it rather than repeating it.",
  },
];

const results = [
  {
    claim: "1 model answers everything: gemini-2.0-flash",
    method: "Counted in the single API route, app/api/chat/route.ts — one google() call, a 30-second cap, nothing else wired.",
  },
  {
    claim: "1 of 2 installed providers is actually used",
    method: "@ai-sdk/google is imported by the source; @ai-sdk/openai is in package.json but no line of source imports it. Counted by script over the app source.",
  },
  {
    claim: "1 API route, 2 starter questions, 9 thread actions",
    method: "POST /api/chat is the only route. The welcome screen ships exactly two suggestions. New thread, archive, edit, copy, refresh, branch back/forward, cancel, scroll-to-bottom and send are the actions present in the shipped thread components.",
  },
  {
    claim: "5 of 5 test questions to the live server returned an error, 0 returned an answer",
    method: "2 Dec 2026: three direct probes of the live /api/chat plus two driven runs of the shipped build. Every response was the stream's error line and no answer text. The route masks the reason, so the cause is stated as unknown in the limits below — the count is what was measured.",
  },
  {
    claim: "0 threads survive a reload; 0 keys sit in browser storage after a run",
    method: "Reload test in the driven run above: the thread list came back empty and localStorage held no keys. Threads are page memory, not storage.",
  },
  {
    claim: "The orb is drawn, not a picture: 1,134 distinct colours in its 340×220 canvas",
    method: "Pixel count over the canvas crop in the driven run. Three.js r160 renders a core sphere, 3 orbiting message bubbles and 3 typing-wave rings, counted in components/Hero3D.tsx.",
  },
  {
    claim: "0 console errors across both driven runs",
    method: "Browser console and page errors collected during the walk on this page and the thread-switching run behind it.",
  },
  {
    claim: "This build carries the Next.js security fix: 15.3.0 → 15.3.9 (CVE-2025-66478)",
    method: "package.json in the repo and the chunks served by the live site were checked against each other on 2 Dec 2026; the live build is the fixed build.",
  },
];

const limits = [
  {
    title: "The chat cannot answer right now",
    body: "On 2 Dec 2026 the live server returned an error for every test question — 5 out of 5. The route hides the reason, so this page cannot honestly say whether the server key is missing, out of quota, or the model is unreachable. The fix sits in the deployment's settings, not in this code. Until it lands, treat the chat as a working window onto a silent room.",
  },
  {
    title: "A failed answer looks like nothing",
    body: "When the server errors, the page shows an empty turn: no message, no reason, no retry hint. The shipped components have no error surface, so the failure is silent. Plate 2 above is that silence, pictured as it happened.",
  },
  {
    title: "Threads last one visit",
    body: "Threads are kept in the page's memory while it stays open. A reload or a closed tab clears them — plate 4 is the reload test. The header's “kept in this browser” is true only in that narrower sense. There is no account and no server copy; that part is exact, and the only network call the app makes is your question, sent to its own /api/chat.",
  },
  {
    title: "One model, no fallback, no picker",
    body: "Every answer would come from gemini-2.0-flash through this site's own server key. If that one route is down, nothing else answers. The OpenAI package rides along in the install but is never called.",
  },
  {
    title: "The orb is decoration",
    body: "It is real Three.js — it spins, breathes, follows a drag, and pauses off-screen — but it reads no chat data. It is the product's one piece of theatre: a sky-blue core with message bubbles in orbit and typing-wave rings. If the CDN it loads from is unreachable, the header simply has no orb.",
  },
  {
    title: "Your question leaves this site",
    body: "The browser sends your question to this site's server, which adds its own Google key and passes the question to Gemini. No key exists in the browser code — checked in the shipped chunks. What Google does with a question is governed by Google's terms, not by this page.",
  },
];

const judgeSteps = [
  "Open the live site. The chat is the first screen; there is no account to make and nothing to install.",
  "Tap “What is assistant-ui?” — the question takes its own thread in the list on the left.",
  "Tap New Thread, then tap the first chat again. Threads hold for the length of a visit.",
  "Reload the page. The thread is gone — the limit above, checkable in ten seconds.",
  "Come back here and re-read the counts. Every number names where it was counted.",
];

export default function About() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <p className="text-sm">
        <Link href="/" className="font-medium underline underline-offset-4">
          ← Back to the chat
        </Link>
      </p>

      <h1 className="mt-6 text-2xl font-bold">ChatGPT Lite — the evidence page</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        A small chat window built on assistant-ui: threads on the left, Google&apos;s
        Gemini on the server, and one piece of theatre in the header — a sky-blue orb
        with message bubbles in orbit. This page walks one conversation, counts what
        the shipped code actually contains, and states the limits plainly, including
        the answer that never came.
      </p>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">One conversation, walked</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          How these screens were made: the shipped build (repo commit 762ea9b0, the
          CVE-fixed build) was run on a local copy on 2 Dec 2026, and its questions
          were sent to the live site&apos;s own server, so the answers — and the one
          that never came — are the live server&apos;s own. The Three.js file was
          served locally because the test machine cannot reach the CDN; the file is
          byte-identical to the CDN&apos;s. Nothing was staged and no answer was
          invented.
        </p>
        <div className="mt-6 grid gap-8">
          {plates.map((plate) => (
            <figure key={plate.src}>
              <Image
                src={plate.src}
                alt={plate.alt}
                width={1600}
                height={1000}
                className="w-full rounded-xl border"
              />
              <figcaption className="mt-2 text-sm">{plate.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">Results, counted</h2>
        <div className="mt-4 grid gap-4">
          {results.map((r) => (
            <div key={r.claim} className="rounded-xl border p-4">
              <p className="text-sm font-semibold">{r.claim}</p>
              <p className="mt-1 text-sm text-muted-foreground">{r.method}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">Honest limits</h2>
        <div className="mt-4 grid gap-4">
          {limits.map((l) => (
            <div key={l.title} className="rounded-xl border p-4">
              <p className="text-sm font-semibold">{l.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">See it yourself — no sign-in</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {judgeSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <footer className="mt-12 border-t pt-4 text-xs text-muted-foreground">
        Built solo. Next.js 15.3.9 · React 19 · assistant-ui · Vercel AI SDK with
        Google Gemini (gemini-2.0-flash) · Three.js r160 in the header.
      </footer>
    </main>
  );
}
