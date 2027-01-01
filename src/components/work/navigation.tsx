'use client';
import type { CardLayout } from './cardClasses';
import { useSyncExternalStore, type ReactNode } from 'react';

function subscribe(update: () => void) {
  window.addEventListener('hashchange', update);
  window.addEventListener('popstate', update);
  return () => {
    window.removeEventListener('hashchange', update);
    window.removeEventListener('popstate', update);
  };
}
export function useProjectHash() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => '',
  );
}

function setProject(href: string, mode: 'open' | 'advance') {
  if (mode === 'open') history.pushState({ caseEntry: true }, '', href);
  else history.replaceState({ caseEntry: Boolean(history.state?.caseEntry) }, '', href);
  window.dispatchEvent(new Event('hashchange'));
}
export function advance(id: string) {
  setProject('#project/' + id, 'advance');
}
export function dismiss() {
  if (history.state?.caseEntry) {
    history.back();
    return;
  }
  history.replaceState(null, '', '#work');
  window.dispatchEvent(new Event('hashchange'));
  document.getElementById('work')?.scrollIntoView();
}
export function ProjectLink({
  id,
  children,
  mode,
}: {
  id: string;
  children: ReactNode;
  mode: CardLayout;
}) {
  const href = '#project/' + id;
  return (
    <a
      href={href}
      data-project-link={mode}
      className={
        'after:absolute after:inset-0 after:z-[2] focus-visible:outline-none! focus-visible:after:outline-3 focus-visible:after:outline-accent ' +
        (mode === 'list'
          ? 'hover:text-accent focus-visible:after:outline-offset-[5px]'
          : 'after:rounded-[1.25rem] ' +
            (mode === 'standard'
              ? 'focus-visible:after:outline-offset-[5px]'
              : 'focus-visible:after:-outline-offset-[5px]') +
            (mode === 'game' ? ' focus-visible:after:outline-white!' : ''))
      }
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        setProject(href, 'open');
      }}
    >
      {children}
    </a>
  );
}
