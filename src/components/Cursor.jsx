import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener('mousemove', move);

    const animate = () => {
      // dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
      }
      // ring follows with lag
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - 22}px, ${ry - 22}px)`;
      }
      requestAnimationFrame(animate);
    };
    animate();

    const grow = () => {
      ringRef.current?.classList.add('big');
      dotRef.current?.classList.add('hidden');
    };
    const shrink = () => {
      ringRef.current?.classList.remove('big');
      dotRef.current?.classList.remove('hidden');
    };

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('button, a, [data-hover]')) grow();
      else shrink();
    });

    return () => document.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
