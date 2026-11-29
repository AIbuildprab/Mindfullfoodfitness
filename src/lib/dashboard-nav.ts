// Navigation only, no data. Five tabs per app so full words fit on a phone.

export type NavIcon =
  | "home" | "today" | "schedule" | "messages" | "inbox" | "training" | "nutrition" | "progress"
  | "overview" | "clients" | "workouts" | "library" | "log" | "invite" | "settings";

export type NavItem = { id: string; label: string; icon: NavIcon };

// Client: Today, Training, Nutrition, Progress, Chat. Booking lives on the Today card (route "schedule").
export const clientNav: NavItem[] = [
  { id: "home", label: "Today", icon: "today" },
  { id: "training", label: "Training", icon: "training" },
  { id: "nutrition", label: "Nutrition", icon: "nutrition" },
  { id: "progress", label: "Progress", icon: "progress" },
  { id: "messages", label: "Chat", icon: "messages" },
];

// Coach: Today, Clients, Inbox, Calendar, Library (workout + nutrition templates).
export const coachNav: NavItem[] = [
  { id: "overview", label: "Today", icon: "today" },
  { id: "clients", label: "Clients", icon: "clients" },
  { id: "messages", label: "Inbox", icon: "inbox" },
  { id: "schedule", label: "Calendar", icon: "schedule" },
  { id: "library", label: "Library", icon: "library" },
];

// Routes that exist without a tab of their own.
export const clientTabIds = [...clientNav.map((n) => n.id), "schedule", "checkin"];
export const coachViewIds = [...coachNav.map((n) => n.id), "training-log", "nutrition", "workouts"];
