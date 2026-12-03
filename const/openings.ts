import { CloudFog, Heart, MailOpen, Ribbon } from "lucide-react";

export const openings = [
  {
    id: "none",
    name: "No Opening",
    description: "The letter is shown right away.",
    icon: MailOpen,
  },
  {
    id: "ribbon",
    name: "Untie the Ribbon",
    description: "Pull the ribbon to unwrap the letter.",
    icon: Ribbon,
  },
  {
    id: "warm",
    name: "Hold to Warm",
    description: "Press and hold to warm the letter until it opens.",
    icon: Heart,
  },
  {
    id: "fog",
    name: "Wipe the Fog Away",
    description: "Swipe across the screen to clear the fog.",
    icon: CloudFog,
  },
] as const;

export type OpeningId = (typeof openings)[number]["id"];
