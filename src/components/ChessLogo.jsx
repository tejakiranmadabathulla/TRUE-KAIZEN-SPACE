/**
 * Uploaded chess artwork (knight / king / rook) — preserved arrangement.
 * Metallic silver look via CSS filters on dark cinematic background.
 */
import { publicUrl } from "../lib/publicUrl.js";

export default function ChessLogo() {
  return (
    <div className="chess-stage" data-chess-stage>
      <div className="platform-glow" />
      <div className="ring" />
      <div className="ring soft" />
      <img
        className="chess-logo"
        src={publicUrl("/chess-logo.png")}
        alt="TRUE KAIZEN chess identity — king, knight and rook"
        width={550}
        height={343}
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}
