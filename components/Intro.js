'use client';
import { useEffect, useState } from 'react';

// The opening card. Shows once per visit, then gets out of the way.
export default function Intro() {
  const [state, setState] = useState('hide');
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('ebg-intro') === '1'; } catch (e) {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setState('show');
    try { sessionStorage.setItem('ebg-intro', '1'); } catch (e) {}
    const a = setTimeout(() => setState('out'), 1500);
    const b = setTimeout(() => setState('hide'), 2100);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (state === 'hide') return null;
  return (
    <div className={'b-intro ' + state} aria-hidden="true">
      <div className="top"><span>Niles, Michigan</span><span>Call of Cthulhu</span><span>D&amp;D</span></div>
      <div className="word">{'ROLLING'.split('').map((c, i) => <b key={i} style={{ animationDelay: `${i * 70}ms` }}>{c}</b>)}</div>
      <div className="tag"><span>Games run</span><span>by people who love them</span></div>
      <div className="bar"><i /></div>
    </div>
  );
}
