'use client';
import { pageWidth, sectionHeading, star, chip } from '@/components/ui/classes';
import { useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { filters, type Layout } from '@/content/types';
import { projects } from '@/content/projects';
import { useGallery } from './ProjectProvider';
import ProjectCard from './ProjectCard';

const viewButton =
  'w-[2.5rem] h-[2.2rem] grid place-items-center rounded-[2.5rem] text-[#6a6b70] [transition:color_.2s,background_.2s,box-shadow_.2s] aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-[0_1px_4px_#15162324] hover:text-accent! [&_svg]:size-[1.16rem] down-660:[&_svg]:size-4 down-355:w-[2.05rem]';
const filterButton =
  chip +
  ' text-[.95rem] min-h-10 py-[.55rem] px-[1.05rem] down-1070:px-3 down-950:px-4 down-660:text-[.885rem] down-660:px-[clamp(.42rem,2.25vw,.82rem)] down-660:min-h-[2.32rem] down-385:px-[.45rem]';
const subscribe = () => () => {};
function storedView(): Layout {
  try {
    return localStorage.getItem('showcase-layout') === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
}
export default function Work() {
  const { visible, filter, fill, select } = useGallery();
  const [filtered, setFiltered] = useState(false);
  const preference = useSyncExternalStore(subscribe, storedView, () => 'grid' as const);
  const [choice, setChoice] = useState<Layout>();
  const layout = choice ?? preference;
  function changeView(view: Layout) {
    const top = window.scrollY;
    flushSync(() => setChoice(view));
    window.scrollTo({ top, behavior: 'instant' });
    try {
      localStorage.setItem('showcase-layout', view);
    } catch {
      /* Keep the in-memory choice. */
    }
  }
  return (
    <section id="work" className={pageWidth} aria-labelledby="work-heading">
      <div className="flex items-center justify-between mb-[1.82rem] gap-[1.4rem] down-1070:gap-3 down-950:grid down-950:grid-cols-[1fr_auto] down-950:gap-4 down-780:mb-[1.22rem] down-355:gap-x-1">
        <h1
          className={sectionHeading + ' down-355:text-[1.26rem] down-355:whitespace-nowrap'}
          id="work-heading"
        >
          <svg className={star} aria-hidden="true">
            <use href="#spark" />
          </svg>
          Featured work
        </h1>
        <div
          className="flex gap-1 items-center ml-auto down-950:ml-0 down-950:row-start-2 down-950:col-span-full down-660:gap-1 down-385:justify-between down-385:gap-0"
          role="group"
          aria-label="Filter work"
        >
          {filters.map((name) => (
            <button
              key={name}
              className={filterButton}
              data-filter={name}
              aria-pressed={filter === name}
              onClick={() => {
                select(name);
                setFiltered(true);
              }}
            >
              {name}
              {name === 'All' && (
                <>
                  {' '}
                  <span className="text-[.8rem] ml-[.13rem]">{projects.length}</span>
                </>
              )}
            </button>
          ))}
        </div>
        <div
          className="flex items-center gap-0.5 rounded-[2.5rem] p-1 bg-[#f4f5f7] down-950:row-start-1 down-950:col-start-2 down-660:p-[.18rem] down-660:gap-0"
          role="group"
          aria-label="Project layout"
        >
          <button
            type="button"
            className={viewButton}
            data-view="grid"
            aria-label="Grid view"
            aria-pressed={layout === 'grid'}
            onClick={() => changeView('grid')}
            title="Grid view"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="7.6" height="7.6" rx="1.5" />
              <rect x="11.4" y="1" width="7.6" height="7.6" rx="1.5" />
              <rect x="1" y="11.4" width="7.6" height="7.6" rx="1.5" />
              <rect x="11.4" y="11.4" width="7.6" height="7.6" rx="1.5" />
            </svg>
          </button>
          <button
            type="button"
            className={viewButton}
            data-view="list"
            aria-label="List view"
            aria-pressed={layout === 'list'}
            onClick={() => changeView('list')}
            title="List view"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 4h16M2 10h16M2 16h16" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className={
          layout === 'grid'
            ? 'grid [overflow-anchor:none] grid-cols-2 grid-flow-row-dense gap-y-[3.25rem] gap-x-[clamp(1.6rem,2.3vw,2rem)] down-660:grid-cols-[1fr] down-660:gap-10'
            : 'grid [overflow-anchor:none] grid-cols-[1fr] gap-0'
        }
        data-layout={layout}
      >
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            layout={layout}
            hidden={!visible.includes(p)}
            fill={p === fill}
          />
        ))}
      </div>
      <p
        className="absolute [clip-path:inset(50%)] overflow-hidden size-px whitespace-nowrap"
        role="status"
        id="filter-status"
      >
        {filtered ? visible.length + ' projects shown' : ''}
      </p>
    </section>
  );
}
