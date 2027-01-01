'use client';
import { useState, useRef, useEffect } from 'react';
import { contact } from '@/content/profile';
export default function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'copy-failed'>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    let ok = false;
    try {
      await navigator.clipboard.writeText(contact.email);
      ok = true;
    } catch {
      const email = document.getElementById('email');
      const selection = getSelection();
      if (selection && email) {
        const range = document.createRange();
        range.selectNodeContents(email);
        selection.removeAllRanges();
        selection.addRange(range);
        try {
          ok = document.execCommand('copy');
        } catch {
          /* Keep the address selected for manual copying. */
        }
        if (ok) selection.removeAllRanges();
      }
    }
    setStatus(ok ? 'copied' : 'copy-failed');
    timer.current = window.setTimeout(() => setStatus('idle'), 1850);
  }
  const label =
    status === 'idle'
      ? 'Copy email address'
      : status === 'copied'
        ? 'Email address copied'
        : 'Email selected. Use your copy shortcut.';

  return (
    <button
      type="button"
      data-status={status}
      className="group relative grid place-items-center rounded-[50%] size-[2.7rem] flex-none border border-[#ffffff6b] text-white hover:bg-[#ffffff2a] down-660:size-[2.35rem] [transition:background_.24s,color_.24s,transform_.22s] data-[status=copied]:text-accent data-[status=copied]:bg-white data-[status=copied]:animate-copied data-[status=copy-failed]:animate-copy-error"
      aria-label={label}
      onClick={copy}
      title="Copy email address"
    >
      <svg
        className="size-[1.28rem] [grid-area:1/1] [transition:opacity_.2s_ease,transform_.2s_ease] group-data-[status=copied]:opacity-0 group-data-[status=copied]:transform-[scale(.5)_rotate(-20deg)]"
        aria-hidden="true"
      >
        <use href="#copy" />
      </svg>
      <svg
        className="size-[1.28rem] [grid-area:1/1] [transition:opacity_.2s_ease,transform_.2s_ease] opacity-0 transform-[scale(.45)] group-data-[status=copied]:opacity-100 group-data-[status=copied]:transform-[scale(1)]"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          className="[stroke-dasharray:1] [stroke-dashoffset:1] group-data-[status=copied]:[stroke-dashoffset:0] group-data-[status=copied]:[transition:stroke-dashoffset_.3s_ease_.1s]"
          pathLength="1"
          d="m4 12 5 5L20 6"
        />
      </svg>
    </button>
  );
}
