import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export function ProjectVideo({ name, title }: { name: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    function updatePlayback() {
      if (!element) return;
      if (inView && !paused && (!reducedMotion || manualPlay) && !document.hidden) {
        void element.play().catch(() => {
          /* The poster and play button remain available if autoplay is blocked. */
        });
      } else element.pause();
    }
    updatePlayback();
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      element.pause();
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [inView, paused, reducedMotion, manualPlay]);

  return (
    <div className="portfolio-primary-image portfolio-video">
      <video
        ref={video}
        src={`/images/portfolio/${name}.mp4`}
        poster={`/images/portfolio/${name}-poster.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${title} project video`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="portfolio-video-control"
        aria-label={`${playing ? 'Pause' : 'Play'} ${title} video`}
        onClick={() => {
          if (playing) {
            setPaused(true);
            video.current?.pause();
          } else {
            setPaused(false);
            setManualPlay(true);
            void video.current?.play().catch(() => {});
          }
        }}
      >
        {playing ? (
          <Pause size={18} aria-hidden="true" />
        ) : (
          <Play size={18} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
