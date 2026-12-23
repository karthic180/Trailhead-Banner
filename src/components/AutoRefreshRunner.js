'use client';

import { useEffect } from 'react';

export default function AutoRefreshRunner({ defaultUser = 'karthic2', intervalMs = 3600000 }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('auto') !== 'true') return;

    const targetUser = (params.get('username') || defaultUser).toLowerCase();

    const triggerBanner = () => {
      const textarea = document.querySelector('textarea[name="trailhead-username"]');
      if (!textarea) return;

      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        'value'
      )?.set;
      nativeSetter?.call(textarea, targetUser);
      textarea.dispatchEvent(new Event('change', { bubbles: true }));
      textarea.dispatchEvent(new Event('input', { bubbles: true }));

      setTimeout(() => {
        const submitBtn = document.querySelector('button.submit-button, button[type="submit"]');
        if (submitBtn && !submitBtn.disabled) {
          submitBtn.click();
        }
      }, 500);
    };

    const initialTimer = setTimeout(triggerBanner, 1000);
    const refreshTimer = setInterval(triggerBanner, intervalMs);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(refreshTimer);
    };
  }, [defaultUser, intervalMs]);

  return null;
}
