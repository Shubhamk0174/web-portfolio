'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { projects } from '@/content/projects';
import type { Filter } from '@/content/types';
import { gallery, findProject, nextProject } from '@/lib/gallery';
import { useProjectHash } from './navigation';
import ProjectDialog from './ProjectDialog';

type GalleryState = ReturnType<typeof gallery> & {
  filter: Filter;
  select: (category: Filter) => void;
};
const Context = createContext<GalleryState | null>(null);

export function useGallery() {
  const state = useContext(Context);
  if (!state) throw new Error('Work must be inside ProjectProvider');
  return state;
}

// The open project follows the URL, so Back and shared links work with the same dialog.
export function ProjectProvider({ children }: { children: ReactNode }) {
  const [filter, select] = useState<Filter>('All');
  const state = gallery(projects, filter);
  const current = findProject(projects, useProjectHash());
  return (
    <Context.Provider value={{ filter, select, ...state }}>
      {children}
      {current && (
        <ProjectDialog project={current} next={nextProject(projects, state.visible, current)} />
      )}
    </Context.Provider>
  );
}
