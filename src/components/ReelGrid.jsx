import { useEffect, useRef, useState } from "react";
import { Volume2, X } from "lucide-react";

export default function ReelGrid({ reels }) {
  const [soundId, setSoundId] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const root = gridRef.current;
    if (!root || soundId) return undefined;

    const videos = [...root.querySelectorAll("video")];
    const playVisible = (video, shouldPlay) => {
      if (shouldPlay) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => playVisible(entry.target, entry.isIntersecting));
      },
      { threshold: 0.55 },
    );

    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [reels, soundId]);

  useEffect(() => {
    if (!soundId) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeSound();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [soundId]);

  function videoIn(id) {
    return gridRef.current?.querySelector(`[data-reel="${id}"] video`) ?? null;
  }

  function openSound(reel, event) {
    const card = event.currentTarget.closest("[data-reel]");
    const video = card?.querySelector("video");
    if (!video) return;

    gridRef.current?.querySelectorAll("video").forEach((other) => {
      if (other !== video) {
        other.pause();
        other.muted = true;
      }
    });

    video.muted = false;
    video.volume = 1;
    video.controls = true;
    video.play().catch(() => {});
    setSoundId(reel.id);
  }

  function closeSound() {
    const video = soundId ? videoIn(soundId) : null;
    if (video) {
      video.muted = true;
      video.controls = false;
      video.play().catch(() => {});
    }
    setSoundId(null);
  }

  return (
    <>
      <div className="reel-grid" ref={gridRef}>
        {reels.map((reel) => {
          const open = soundId === reel.id;
          return (
            <article
              className={open ? "reel-card is-sound" : "reel-card"}
              data-reel={reel.id}
              key={reel.id}
            >
              <video
                src={reel.src}
                muted={!open}
                controls={open}
                loop
                playsInline
                preload="metadata"
                aria-label={reel.title}
              />
              {open ? (
                <button type="button" className="reel-close" onClick={closeSound} aria-label="Close reel">
                  <X size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  className="reel-hit"
                  onClick={(event) => openSound(reel, event)}
                  aria-label={`Play ${reel.title} with sound`}
                >
                  <span className="reel-hit-copy">
                    <strong>{reel.title}</strong>
                    <span>{reel.caption}</span>
                    <span className="reel-sound-label">
                      <Volume2 size={14} />
                      Tap for sound
                    </span>
                  </span>
                </button>
              )}
            </article>
          );
        })}
      </div>
      {soundId ? (
        <button type="button" className="reel-backdrop" aria-label="Close reel" onClick={closeSound} />
      ) : null}
    </>
  );
}
