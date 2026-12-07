export const CONTACT_NAMES = [
  "instagram",
  "bluesky",
  "twitter",
  "reddit",
  "linkedin",
] as const;

export const CONTACT_LINKS: Record<(typeof CONTACT_NAMES)[number], string> = {
  instagram: "https://www.instagram.com/charlieriback/",
  bluesky: "https://bsky.app/profile/charlieriback.bsky.social",
  twitter: "https://x.com/charlieriback",
  reddit: "https://www.reddit.com/user/Chucklebuck1e/",
  linkedin: "https://www.linkedin.com/in/charlie-zeifman-9161b4235/",
};
