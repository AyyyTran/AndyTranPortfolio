import React, {useEffect, useRef, useState} from 'react';

// Lightweight replacement for react-reveal's <Fade>.
// direction: 'left' | 'right' | 'up' | 'down' (the side the element slides in from)
const OFFSETS = {
  left: 'translate3d(-40px, 0, 0)',
  right: 'translate3d(40px, 0, 0)',
  bottom: 'translate3d(0, 40px, 0)',
  top: 'translate3d(0, -40px, 0)',
};

const Reveal = ({from = 'bottom', duration = 1000, className = '', children}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.1}
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : OFFSETS[from],
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
