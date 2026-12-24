import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_PROFILE, SEED } from "./seed";
import type { Piece, Profile, Status } from "./desk-types";

type DeskState = {
  profile: Profile;
  pieces: Piece[];
  selectedId: string;
  select: (id: string) => void;
  patch: (id: string, partial: Partial<Piece>) => void;
  setStatus: (id: string, status: Status) => void;
  setProfile: (partial: Partial<Profile>) => void;
  addFromPrompt: (title: string, notes: string, pillar: string) => void;
  reset: () => void;
};

function draftFrom(title: string, notes: string): Pick<Piece, "recommended" | "alternative"> {
  const clean = notes.trim();
  return {
    recommended: clean
      ? `${title.trim()}\n\n${clean}\n\nif a detail is not in a source, it does not go in the post.`
      : "",
    alternative: clean
      ? `shorter version.\n\n${clean.split("\n")[0]}\n\nsource in the reply if anyone wants the primary writeup.`
      : "",
  };
}

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      pieces: SEED,
      selectedId: SEED[0]!.id,
      select: (id) => set({ selectedId: id }),
      patch: (id, partial) =>
        set({
          pieces: get().pieces.map((p) => (p.id === id ? { ...p, ...partial } : p)),
        }),
      setStatus: (id, status) =>
        set({
          pieces: get().pieces.map((p) => (p.id === id ? { ...p, status } : p)),
        }),
      setProfile: (partial) => set({ profile: { ...get().profile, ...partial } }),
      addFromPrompt: (title, notes, pillar) => {
        const id = `p-${Date.now()}`;
        const drafts = draftFrom(title, notes);
        const piece: Piece = {
          id,
          title: title.trim() || "Untitled brief",
          pillar: pillar.trim() || "Inbox",
          urgency: "recent",
          happened: notes.trim() || "Notes not added yet.",
          interesting: "Fill this after you read the primary source.",
          why: "Say why a reader should care, or drop the topic.",
          fresh: "Check whether this was already widely discussed.",
          limits: "Do not invent numbers, quotes, or personal experience.",
          angle: title.trim(),
          sources: [],
          ...drafts,
          thread: [],
          body: drafts.recommended,
          status: notes.trim() ? "drafted" : "inbox",
          scheduledFor: "",
          feedback: "",
          createdAt: new Date().toISOString(),
        };
        set({ pieces: [piece, ...get().pieces], selectedId: id });
      },
      reset: () =>
        set({ pieces: SEED, selectedId: SEED[0]!.id, profile: DEFAULT_PROFILE }),
    }),
    { name: "signal-desk-v1" },
  ),
);
