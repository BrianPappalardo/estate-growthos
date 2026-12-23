/**
 * Site-owned chat copy. The widget record owns the in-thread welcome line,
 * feedback wording and form fields; everything here is our own chrome.
 */
export const CHAT_COPY = {
  heading: "Flying Leap Studio",
  subHeading: "Ask about Leadli, pricing, or getting your system built.",
  teaser: "Questions about Leadli? Ask us.",
  launcherLabel: "Open chat",
  quickReplies: ["I'm an estate planner", "Professional services", "Field services"],
  composerPlaceholder: "Write a message…",
  typingLabel: "Someone is typing",
  offlineNote: "You're offline — messages will send when you reconnect.",
  reconnectingNote: "Reconnecting…",
  unsupportedNote: "This chat type can't be displayed here.",
} as const;
