'use client';

import { useState } from 'react';

/** Loads a third-party embed only when asked — keeps pages fast and private by default. */
export function EmbedFacade({ src, title, fallbackHref }: { src: string; title: string; fallbackHref: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="embed">
      {on ? (
        <iframe className="embed__frame" src={src} title={title} loading="lazy" allowFullScreen />
      ) : (
        <div className="embed__placeholder">
          <p>
            Interactive dashboard hosted on Tableau Public. Loading it connects to tableau.com and may take a few seconds.
          </p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn" onClick={() => setOn(true)}>
              Load interactive dashboard
            </button>
            <a className="btn btn--ghost" href={fallbackHref} target="_blank" rel="noopener">
              Open in Tableau Public<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
