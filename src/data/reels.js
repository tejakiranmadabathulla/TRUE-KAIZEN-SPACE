import { publicUrl } from "../lib/publicUrl.js";

/** Vertical films from the Reels folder. Featured clips show on the home board. */
export const REELS = [
  {
    id: "sketch-clothing",
    title: "Sketch Clothing Brand",
    caption: "Brand reel",
    src: publicUrl("/reels/sketch-clothing.mp4"),
    featured: true,
  },
  {
    id: "sb-ventures-reel",
    title: "SB Ventures",
    caption: "Brand reel",
    src: publicUrl("/reels/sb-ventures-reel.mp4"),
    featured: true,
  },
  {
    id: "sb-reel",
    title: "SB Reel",
    caption: "Brand reel",
    src: publicUrl("/reels/sb-reel.mp4"),
    featured: true,
  },
  {
    id: "viswa-glasses",
    title: "Viswa Glasses",
    caption: "Brand shoot",
    src: publicUrl("/reels/viswa-glasses.mp4"),
    featured: true,
  },
  {
    id: "nirmala",
    title: "Nirmala Kitchen and Wardrobe",
    caption: "Brand shoot",
    src: publicUrl("/reels/nirmala.mp4"),
    featured: true,
  },
  {
    id: "tea3",
    title: "TEA3",
    caption: "Brand shoot",
    src: publicUrl("/reels/tea3.mp4"),
    featured: true,
  },
  {
    id: "sb-ventures-brand",
    title: "SB Ventures",
    caption: "Brand shoot",
    src: publicUrl("/reels/sb-ventures-brand.mp4"),
    featured: false,
  },
];

export const FEATURED_REELS = REELS.filter((reel) => reel.featured);
