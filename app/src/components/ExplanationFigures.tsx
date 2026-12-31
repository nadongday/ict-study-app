import { useState } from 'react';
import type { Figure } from '../types';

/** 교재 해설에 들어 있는 그림·표 (문제 그림과 구분해 해설 아래에 보여 준다) */
export function ExplanationFigures({ figures }: { figures?: Figure[] }) {
  const [zoom, setZoom] = useState<string | null>(null);
  if (!figures?.length) return null;
  return (
    <>
      {figures.map((f) => (
        <figure key={f.id} className="qfig">
          <img src={f.src} alt={f.caption ?? '해설 그림'} onClick={() => setZoom(f.src)} />
          <figcaption className="muted small">{f.caption} · 눌러서 확대</figcaption>
        </figure>
      ))}
      {zoom && (
        <div className="zoom" onClick={() => setZoom(null)}>
          <img src={zoom} alt="확대 그림" />
          <span className="zoom-close">닫기 ✕</span>
        </div>
      )}
    </>
  );
}
