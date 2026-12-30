'use client';

import { useState } from 'react';
import { captureEvent } from '@/integrations/posthog';

/**
 * SendToComputer
 *
 * Backbone is desktop-only, so phone visitors get a way to send the page to their computer.
 * Opens the native share sheet when there is one, otherwise copies the link.
 */
export function SendToComputer() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleSend = async () => {
    const url = `${window.location.origin}/?utm_source=phone_to_computer`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Backbone', url });
        captureEvent('sent_to_computer', { method: 'share' });
        return;
      } catch (error) {
        // Closing the share sheet is not a failure
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      captureEvent('sent_to_computer', { method: 'copy' });
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handleSend}
        className="font-mono text-base sm:text-lg font-bold lowercase tracking-wider bg-red-500 text-black active:bg-white transition-colors rounded px-3 py-2 cursor-pointer"
      >
        $ send-link-to-my-desktop
      </button>
      <p role="status" className="font-mono text-xs text-white empty:hidden">
        {status === 'copied' && 'link copied, now paste it somewhere ur computer can see'}
        {status === 'failed' && 'didnt work, just open backbonehierarchy.com on ur computer'}
      </p>
    </div>
  );
}
