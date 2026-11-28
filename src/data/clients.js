import { publicUrl } from "../lib/publicUrl.js";

/**
 * Client logos — files live in /public/clients/
 */
export const CLIENTS = [
  { id: "mounis-maguva", name: "Mouni's Maguva", logo: publicUrl("/clients/mounis-maguva.png") },
  { id: "vijara-styles", name: "Vijara Styles", logo: publicUrl("/clients/vijara-styles.png") },
  { id: "vs", name: "VS", logo: publicUrl("/clients/vs-crest.png") },
  { id: "kesari-properties", name: "Kesari Properties", logo: publicUrl("/clients/kesari-properties.jpg"), tone: "light" },
];
