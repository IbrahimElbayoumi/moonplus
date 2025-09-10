// useScrollReveal.js
import { useState, useEffect, useRef } from "react";

export default function useScrollReveal(count) {
  const sectionRefs = useRef([]);
  const [visibleIndexes, setVisibleIndexes] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting && !visibleIndexes.includes(index)) {
            setVisibleIndexes(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionRefs.current.forEach(ref => ref && observer.observe(ref));
    return () => sectionRefs.current.forEach(ref => ref && observer.unobserve(ref));
  }, [visibleIndexes]);

  const wrapComponents = (components) =>
    components.map((Component, idx) => (
      <div
        key={idx}
        ref={el => sectionRefs.current[idx] = el}
        data-index={idx}
        className={`transition-all duration-700 transform ${
          visibleIndexes.includes(idx)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
        style={{ transitionDelay: `${idx * 100}ms` }}
      >
        <Component />
      </div>
    ));

  return wrapComponents;
}
