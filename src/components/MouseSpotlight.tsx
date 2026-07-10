import { useEffect, useRef } from 'react';

export default function MouseSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for smooth performance
      animationFrameId = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.background = `
            radial-gradient(300px circle at ${e.clientX}px ${e.clientY}px, rgba(255, 31, 31, 0.09), transparent 100%),
            radial-gradient(800px circle at ${e.clientX}px ${e.clientY}px, rgba(255, 31, 31, 0.05), transparent 100%)
          `;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300 transform-gpu mix-blend-screen"
      style={{
        background: `
          radial-gradient(10px circle at 50% 50%, rgba(255, 31, 31, 0), transparent 50%),
          radial-gradient(10px circle at 50% 50%, rgba(255, 31, 31, 0), transparent 100%)
        `,
      }}
    />
  );
}
