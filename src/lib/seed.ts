import type { Piece, Profile } from "./desk-types";

export const DEFAULT_PROFILE: Profile = {
  handle: "",
  name: "",
  pillars: "Software engineering, AI, systems, developer tools",
  voiceDo:
    "Sound like a person who understood the thing.\nName the mechanism, not the headline.\nOne sharp post beats a forced thread.\nKeep claims tied to a source.",
  voiceDont:
    "Do not invent personal experience, numbers, or quotes.\nNo corporate motivational language.\nNo emoji stuffing or hype.\nDo not treat a draft as published.",
};

export const SEED: Piece[] = [
  {
    id: "p-agents",
    title: "Agent demos still hide the failure mode",
    pillar: "AI",
    urgency: "recent",
    happened:
      "Agent frameworks keep shipping memory, tools, and multi-step loops. Most public writeups still show a task that completes on the first try.",
    interesting:
      "The hard part is not calling a tool. It is knowing whether the result is the one you meant, whether a retry double-applies a side effect, and whether you can point at the step that failed.",
    why: "People shipping agents into real workflows hit reliability long before they hit model quality.",
    fresh: "Treat a run like a line of small stations with a visible handoff, instead of one clever loop.",
    limits: "Do not name a version or a benchmark unless it is in a source you linked.",
    angle: "The interesting engineering is still the failure mode.",
    sources: [
      {
        label: "Anthropic \u2014 building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
    ],
    recommended:
      "most agent writeups still show the happy path.\n\nthe interesting part is the boring part: did the tool call actually succeed, did a retry double-apply the side effect, and can you point at the station that failed.\n\na step should stay on the to-do list until the irreversible action actually lands.",
    alternative:
      "If your agent can only tell you the final answer, you do not have an agent. You have a script that sometimes works.\n\nShow the station that failed, the input it saw, and a rule that records success only after the side effect succeeds.",
    thread: [],
    body: "",
    status: "inbox",
    scheduledFor: "",
    feedback: "",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "p-idempotent",
    title: "Mark it done only after it actually happens",
    pillar: "Systems",
    urgency: "evergreen",
    happened:
      "A job writes 'done' before the external side effect succeeds. On failure the record says finished and the work is gone.",
    interesting:
      "Attempt the irreversible step. Persist the success marker only after that call returns success. Failures stay eligible for the next run.",
    why: "This is how you ship something you cannot roll back without inventing a cleanup queue.",
    fresh: "Evergreen. Still the difference between 'we did it' and 'we think we did it'.",
    limits: "Do not attach this to a named employer or a dollar figure unless you add that yourself.",
    angle: "Tiny ordering decision, huge trust.",
    sources: [
      {
        label: "AWS \u2014 making retries safe with idempotency",
        url: "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
      },
    ],
    recommended:
      "one rule for any job that talks to the outside world:\n\nonly mark the work done after the irreversible step succeeds.\n\nif the send fails, it stays on the list. the next run picks it up.",
    alternative:
      "Dry run, then send-to-self, then a small real batch. The irreversible moment should feel boring because you already rehearsed it.",
    thread: [],
    body: "",
    status: "drafted",
    scheduledFor: "",
    feedback: "",
    createdAt: "2026-12-23T08:00:00.000Z",
  },
  {
    id: "p-start",
    title: "Understand the job before you automate it",
    pillar: "Engineering practice",
    urgency: "evergreen",
    happened:
      "Automation projects fail when the first artifact is code and the process, the field sources, and the other party's template are still unknown.",
    interesting:
      "Four moves before the editor: perform the manual job, reuse a proven shape, map every field to a source, confirm the output with the party who has to accept it.",
    why: "Progress at the start is understanding, not lines of code.",
    fresh: "Evergreen.",
    limits: "Personal framing only if you write the story yourself.",
    angle: "You cannot automate a process you cannot perform.",
    sources: [],
    recommended:
      "the most useful stretch of an automation project is often the part with almost no code.\n\nlearn the manual job until you can do it. stand on a pattern that already works. write down where every field comes from. get the other side to bless the template before you build around a guess.",
    alternative:
      "If you cannot do the job by hand, you will automate your misunderstanding. At scale.",
    thread: [],
    body: "",
    status: "inbox",
    scheduledFor: "",
    feedback: "",
    createdAt: "2026-12-22T08:00:00.000Z",
  },
];
