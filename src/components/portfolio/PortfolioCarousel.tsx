import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { homeProjectBrands } from '../../content/home';
import { projects } from '../../data/projects';

const carouselProjects = ['3', '2', '1', '4'].map((id) =>
  projects.find((project) => project.id === id)!,
);

export function PortfolioCarousel() {
  const viewport = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, moved: false, startX: 0, startScroll: 0 });
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const slideWidth = useCallback(() => {
    const element = viewport.current;
    const card = element?.querySelector<HTMLElement>('.portfolio-brand-slide');
    return element && card
      ? card.offsetWidth + parseFloat(getComputedStyle(element).columnGap)
      : 0;
  }, []);

  const move = useCallback(
    (direction: number) => {
      viewport.current?.scrollBy({
        left: direction * slideWidth(),
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    },
    [reducedMotion, slideWidth],
  );

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = new ResizeObserver(() => {
      element.scrollTo({
        left: slideWidth() * (carouselProjects.length + 0.35),
        behavior: 'instant',
      });
    });
    resize.observe(element);
    const visibility = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    visibility.observe(element);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      clearTimeout(settleTimer.current);
    };
  }, [slideWidth]);

  useEffect(() => {
    if (paused || hovered || reducedMotion || !visible || !pageVisible) return;
    const timer = window.setInterval(() => {
      if (!drag.current.down) move(1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reducedMotion, visible, pageVisible, move]);

  function settleScroll() {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const element = viewport.current;
      const width = slideWidth();
      if (!element || !width || drag.current.down) return;
      const cycle = width * carouselProjects.length;
      // Repeated slides keep the same pixels visible when the loop is recentered.
      const hasFocusedSlide = element.contains(document.activeElement);
      if (!hasFocusedSlide && element.scrollLeft < cycle * 0.5)
        element.scrollTo({ left: element.scrollLeft + cycle, behavior: 'instant' });
      else if (!hasFocusedSlide && element.scrollLeft > cycle * 1.5)
        element.scrollTo({ left: element.scrollLeft - cycle, behavior: 'instant' });
      setActive(
        ((Math.round(element.scrollLeft / width) % carouselProjects.length) +
          carouselProjects.length) %
          carouselProjects.length,
      );
    }, 160);
  }

  return (
    <div
      className="portfolio-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="portfolio-carousel-curve">
        <div
          ref={viewport}
          className="portfolio-carousel-track"
          onFocusCapture={() => setPaused(true)}
          onScroll={settleScroll}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              const links = Array.from(
                event.currentTarget.querySelectorAll<HTMLAnchorElement>('[tabindex="0"]'),
              );
              const focused = links.findIndex((link) => link === document.activeElement);
              const direction = event.key === 'ArrowRight' ? 1 : -1;
              if (focused >= 0)
                links[(focused + direction + links.length) % links.length].focus();
              else move(direction);
            }
          }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            drag.current = {
              down: true,
              moved: false,
              startX: event.clientX,
              startScroll: event.currentTarget.scrollLeft,
            };
          }}
          onPointerMove={(event) => {
            if (!drag.current.down || event.pointerType === 'touch') return;
            const distance = event.clientX - drag.current.startX;
            if (Math.abs(distance) > 6) {
              drag.current.moved = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              event.currentTarget.scrollLeft = drag.current.startScroll - distance;
            }
          }}
          onPointerUp={(event) => {
            drag.current.down = false;
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              event.currentTarget.releasePointerCapture(event.pointerId);
            settleScroll();
          }}
          onPointerCancel={() => {
            drag.current.down = false;
            settleScroll();
          }}
          onPointerLeave={() => {
            if (!drag.current.moved) drag.current.down = false;
          }}
          onClickCapture={(event) => {
            if (drag.current.moved) {
              event.preventDefault();
              drag.current.moved = false;
            }
          }}
          onDragStart={(event) => event.preventDefault()}
        >
          {[0, 1, 2].flatMap((copy) =>
            carouselProjects.map((project, index) => (
              <Link
                key={`${copy}-${project.id}`}
                to={`/portfolio/${project.id}`}
                className={`portfolio-brand-slide portfolio-brand-${project.id}`}
                style={{ backgroundColor: homeProjectBrands[project.id].background }}
                aria-label={`${project.title}, project ${index + 1} of ${carouselProjects.length}`}
                aria-hidden={copy !== 1 ? true : undefined}
                tabIndex={copy === 1 ? 0 : -1}
                draggable={false}
              >
                <img
                  src={homeProjectBrands[project.id].logo}
                  alt={project.title}
                  draggable={false}
                />
              </Link>
            )),
          )}
        </div>
      </div>
      <div className="portfolio-carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous project">
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <span
          className="portfolio-carousel-position"
          aria-live={paused ? 'polite' : 'off'}
        >
          {String(active + 1).padStart(2, '0')} / 04
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next project">
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play carousel' : 'Pause carousel'}
          >
            {paused ? (
              <Play size={18} aria-hidden="true" />
            ) : (
              <Pause size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
