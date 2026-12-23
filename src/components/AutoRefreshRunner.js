'use client';

import { useEffect } from 'react';

export default function AutoRefreshRunner({ defaultUser = 'karthic2', intervalMs = 3600000 }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('auto') !== 'true') return;

    const targetUser = (params.get('username') || defaultUser).toLowerCase();

    const triggerBanner = () => {
      const textarea = document.querySelector('textarea[name="trailhead-username"]');
      const form = textarea?.closest('form');
      if (!textarea || !form) return;

      // Update React's controlled textarea value properly
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        'value'
      )?.set;
      nativeSetter?.call(textarea, targetUser);
      textarea.dispatchEvent(new Event('input', { bubbles: true }));

      setTimeout(() => {
        form.requestSubmit();
      }, 200);
    };

    // Run 600ms after the page finishes loading
    const initialTimer = setTimeout(triggerBanner, 600);

    // Re-run automatically every hour (3,600,000 ms)
    const refreshTimer = setInterval(triggerBanner, intervalMs);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(refreshTimer);
    };
  }, [defaultUser, intervalMs]);

  return null;
}
