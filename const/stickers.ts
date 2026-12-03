export const stickers = [
  { id: "s1", src: "/amimations/s1.json" },
] as const;

export type StickerId = (typeof stickers)[number]["id"];
