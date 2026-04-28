import type { Chat, Message, User } from "@/types/chat";

export const CURRENT_USER_ID = "u-self";

export const users: Record<string, User> = {
  [CURRENT_USER_ID]: {
    id: CURRENT_USER_ID,
    name: "You",
    initials: "YO",
    accentClass: "bg-indigo-500",
    status: "online",
    lastSeenLabel: "Active now",
  },
  "u-elena": {
    id: "u-elena",
    name: "Elena Vasquez",
    initials: "EV",
    accentClass: "bg-rose-500",
    status: "online",
    lastSeenLabel: "Active now",
  },
  "u-marcus": {
    id: "u-marcus",
    name: "Marcus Chen",
    initials: "MC",
    accentClass: "bg-emerald-500",
    status: "online",
    lastSeenLabel: "Active now",
  },
  "u-priya": {
    id: "u-priya",
    name: "Priya Raman",
    initials: "PR",
    accentClass: "bg-amber-500",
    status: "away",
    lastSeenLabel: "Away · 12m",
  },
  "u-jonas": {
    id: "u-jonas",
    name: "Jonas Weber",
    initials: "JW",
    accentClass: "bg-sky-500",
    status: "offline",
    lastSeenLabel: "Last seen yesterday",
  },
  "u-aiko": {
    id: "u-aiko",
    name: "Aiko Tanaka",
    initials: "AT",
    accentClass: "bg-fuchsia-500",
    status: "offline",
    lastSeenLabel: "Last seen 3h ago",
  },
  "u-design": {
    id: "u-design",
    name: "Design Crew",
    initials: "DC",
    accentClass: "bg-violet-500",
    status: "online",
    lastSeenLabel: "5 members online",
  },
};

export const messages: Message[] = [
  // Elena
  {
    id: "m-e1",
    chatId: "c-elena",
    senderId: "u-elena",
    body: "Hey! Did you get a chance to look at the brief I sent over?",
    timeLabel: "9:14 AM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-e2",
    chatId: "c-elena",
    senderId: CURRENT_USER_ID,
    body: "Skimmed it this morning — section 3 is exactly what we needed.",
    timeLabel: "9:21 AM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-e3",
    chatId: "c-elena",
    senderId: "u-elena",
    body: "Perfect. I'll start on the moodboard right after lunch.",
    timeLabel: "9:22 AM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-e4",
    chatId: "c-elena",
    senderId: "u-elena",
    body: "Pulling references from the latest issue of Eye magazine 👀",
    timeLabel: "9:23 AM",
    dayKey: "today",
    status: "delivered",
  },

  // Marcus
  {
    id: "m-m1",
    chatId: "c-marcus",
    senderId: "u-marcus",
    body: "Pushed the auth refactor — tests are green.",
    timeLabel: "8:02 AM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-m2",
    chatId: "c-marcus",
    senderId: CURRENT_USER_ID,
    body: "Nice. Reviewing now.",
    timeLabel: "8:04 AM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-m3",
    chatId: "c-marcus",
    senderId: "u-marcus",
    body: "Let me know if you want me to split the migration into two PRs.",
    timeLabel: "8:46 AM",
    dayKey: "today",
    status: "delivered",
  },

  // Priya
  {
    id: "m-p1",
    chatId: "c-priya",
    senderId: "u-priya",
    body: "Did the client confirm the timeline for Q3?",
    timeLabel: "7:12 PM",
    dayKey: "yesterday",
    status: "read",
  },
  {
    id: "m-p2",
    chatId: "c-priya",
    senderId: CURRENT_USER_ID,
    body: "Yep, kickoff on the 6th. I'll forward the email.",
    timeLabel: "7:30 PM",
    dayKey: "yesterday",
    status: "read",
  },
  {
    id: "m-p3",
    chatId: "c-priya",
    senderId: "u-priya",
    body: "Thanks! Talk tomorrow.",
    timeLabel: "7:31 PM",
    dayKey: "yesterday",
    status: "read",
  },

  // Jonas
  {
    id: "m-j1",
    chatId: "c-jonas",
    senderId: "u-jonas",
    body: "Sent over the contract for review — no rush.",
    timeLabel: "4:18 PM",
    dayKey: "yesterday",
    status: "read",
  },
  {
    id: "m-j2",
    chatId: "c-jonas",
    senderId: CURRENT_USER_ID,
    body: "Got it, I'll loop in legal first thing Monday.",
    timeLabel: "4:42 PM",
    dayKey: "yesterday",
    status: "read",
  },

  // Aiko
  {
    id: "m-a1",
    chatId: "c-aiko",
    senderId: "u-aiko",
    body: "The illustrations are ready whenever you want to take a look 🎨",
    timeLabel: "11:02 AM",
    dayKey: "earlier",
    status: "read",
  },

  // Design Crew
  {
    id: "m-d1",
    chatId: "c-design",
    senderId: "u-elena",
    body: "Friday review pushed to 3pm — works for everyone?",
    timeLabel: "2:11 PM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-d2",
    chatId: "c-design",
    senderId: "u-aiko",
    body: "Works for me.",
    timeLabel: "2:13 PM",
    dayKey: "today",
    status: "read",
  },
  {
    id: "m-d3",
    chatId: "c-design",
    senderId: "u-marcus",
    body: "Same here 👍",
    timeLabel: "2:14 PM",
    dayKey: "today",
    status: "read",
  },
];

export const chats: Chat[] = [
  {
    id: "c-elena",
    participantId: "u-elena",
    unreadCount: 2,
    isTyping: true,
    lastMessageId: "m-e4",
    lastActivityLabel: "9:23 AM",
  },
  {
    id: "c-marcus",
    participantId: "u-marcus",
    unreadCount: 0,
    isTyping: false,
    lastMessageId: "m-m3",
    lastActivityLabel: "8:46 AM",
  },
  {
    id: "c-design",
    participantId: "u-design",
    unreadCount: 0,
    isTyping: false,
    lastMessageId: "m-d3",
    lastActivityLabel: "2:14 PM",
  },
  {
    id: "c-priya",
    participantId: "u-priya",
    unreadCount: 0,
    isTyping: false,
    lastMessageId: "m-p3",
    lastActivityLabel: "Yesterday",
  },
  {
    id: "c-jonas",
    participantId: "u-jonas",
    unreadCount: 0,
    isTyping: false,
    lastMessageId: "m-j2",
    lastActivityLabel: "Yesterday",
  },
  {
    id: "c-aiko",
    participantId: "u-aiko",
    unreadCount: 1,
    isTyping: false,
    lastMessageId: "m-a1",
    lastActivityLabel: "Mon",
  },
];

export const dayLabels: Record<string, string> = {
  today: "Today",
  yesterday: "Yesterday",
  earlier: "Earlier this week",
};

export const dayOrder = ["earlier", "yesterday", "today"];
