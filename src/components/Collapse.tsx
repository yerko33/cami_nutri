import { ReactNode, useEffect, useRef, useState } from 'react';

interface CollapseProps {
  open: boolean;
  children: ReactNode;
  id?: string;
  role?: string;
  ariaLabelledBy?: string;
}

export function Collapse({ open, children, id, role, ariaLabelledBy }: CollapseProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>(open ? 'auto' : 0);
  const [isAnimating, setIsAnimating] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      setHeight(open ? 'auto' : 0);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeight(open ? 'auto' : 0);
      setIsAnimating(false);
      return;
    }

    if (open) {
      const targetHeight = el.scrollHeight;
      setHeight(0);
      setIsAnimating(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setHeight(targetHeight);
        });
      });
      const timer = window.setTimeout(() => {
        setHeight('auto');
        setIsAnimating(false);
      }, 210);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    } else {
      const currentHeight = el.scrollHeight;
      setHeight(currentHeight);
      setIsAnimating(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setHeight(0);
        });
      });
      const timer = window.setTimeout(() => {
        setIsAnimating(false);
      }, 200);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
  }, [open]);

  return (
    <div
      id={id}
      role={role}
      aria-labelledby={ariaLabelledBy}
      aria-hidden={!open}
      style={{
        height: height === 'auto' ? 'auto' : `${height}px`,
        opacity: open ? 1 : 0,
        transition: 'height 200ms var(--ease-out), opacity 180ms var(--ease-out)',
        overflow: isAnimating || !open ? 'hidden' : 'visible',
      }}
    >
      <div ref={innerRef} className={open ? 'visible' : 'invisible'}>
        {children}
      </div>
    </div>
  );
}
