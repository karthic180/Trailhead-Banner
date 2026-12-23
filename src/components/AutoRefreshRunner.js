'use client';
import { useEffect } from 'react';
export default function AutoRefreshRunner({ user = 'karthic2', ms = 3600000 }) {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get('auto') !== 'true') return;
    const input = document.querySelector('textarea[name="trailhead-username"]');
    const form = input?.closest('form');
    const tick = () => { if (input && form) { input.value = q.get('username') || user; form.requestSubmit(); } };
    const t = setTimeout(tick, 600);
    const id = setInterval(tick, ms);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [user, ms]);
  return null;
}
