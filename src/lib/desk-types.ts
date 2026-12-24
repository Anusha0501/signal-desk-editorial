export type Urgency = "breaking" | "recent" | "evergreen" | "personal";
export type Status =
  | "inbox"
  | "drafted"
  | "approved"
  | "scheduled"
  | "published"
  | "rejected";

export type Source = { label: string; url: string };

export type Piece = {
  id: string;
  title: string;
  pillar: string;
  urgency: Urgency;
  happened: string;
  interesting: string;
  why: string;
  fresh: string;
  limits: string;
  angle: string;
  sources: Source[];
  recommended: string;
  alternative: string;
  thread: string[];
  body: string;
  status: Status;
  scheduledFor: string;
  feedback: string;
  createdAt: string;
};

export type Profile = {
  handle: string;
  name: string;
  pillars: string;
  voiceDo: string;
  voiceDont: string;
};
