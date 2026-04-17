import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Segoe UI',
});

interface MermaidProps {
  chart: string;
  id: string;
}

export const Mermaid: React.FC<MermaidProps> = ({ chart, id }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      const mermaidDiv = document.createElement('div');
      mermaidDiv.id = `mermaid-${id}`;
      mermaidDiv.className = 'mermaid';
      mermaidDiv.textContent = chart;
      containerRef.current.appendChild(mermaidDiv);
      mermaid.contentLoaded();
    }
  }, [chart, id]);

  return (
    <div className="flex justify-center items-center w-full bg-white rounded p-8 overflow-x-auto border border-ms-border">
      <div ref={containerRef} className="w-full h-full min-h-[300px]" />
    </div>
  );
};
