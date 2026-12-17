"use client";
import { useEffect, useRef, useState } from "react";

export default function ScrollSong() {
  const audio = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    let timer = 0;
    let target = false;
    const fade = (on: boolean) => {
      if (on === target && on !== a.paused) return;
      target = on;
      window.clearInterval(timer);
      if (on) {
        if (a.paused) a.volume = 0;
        a.play().catch(() => { target = false; }); // browser needs one tap first
      }
      timer = window.setInterval(() => {
        a.volume = Math.min(0.75, Math.max(0, a.volume + (on ? 0.05 : -0.1)));
        if (on ? a.volume >= 0.75 : a.volume <= 0) {
          window.clearInterval(timer);
          if (!on) a.pause();
        }
      }, 70);
    };
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      const t = document.getElementById("trailers")?.getBoundingClientRect();
      const onTrailer = !!t && t.top < innerHeight * 0.6 && t.bottom > innerHeight * 0.4;
      fade(wanted.current && !document.hidden && !onTrailer && scrollY > innerHeight * 0.4);
    };
    const events = ["scroll", "pointerup", "touchend", "keydown"];
    events.forEach((e) => window.addEventListener(e, update, { passive: true }));
    document.addEventListener("visibilitychange", update);
    return () => {
      events.forEach((e) => window.removeEventListener(e, update));
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, []);

  const toggle = () => {
    const a = audio.current!;
    wanted.current = a.paused;
    if (a.paused) { a.volume = 0.75; a.play(); } else a.pause();
  };

  return (
    <>
      <audio ref={audio} src="/audio/theme.mp3" loop preload="auto"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: `${progress * 100}%`, background: "var(--red)", zIndex: 10000 }} />
      <button onClick={toggle} onPointerUp={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        style={{ position: "fixed", right: 16, bottom: 16, zIndex: 9998, background: "var(--red)", color: "#fff", border: 0, borderRadius: 999, padding: "12px 20px", fontFamily: "sans-serif", fontWeight: 700, cursor: "pointer" }}>
        {playing ? "Pause song" : "Play song"}
      </button>
    </>
  );
}
