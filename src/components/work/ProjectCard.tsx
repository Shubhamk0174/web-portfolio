import type { Project } from '@/content/types';
import { ProjectLink } from './navigation';

import { Artwork } from './Artwork';
import { cardClasses, backgrounds, detailBase, visitBase, type CardLayout } from './cardClasses';
import type { Layout } from '@/content/types';
export default function ProjectCard({
  project,
  hidden,
  layout,
  fill,
}: {
  project: Project;
  hidden: boolean;
  layout: Layout;
  fill: boolean;
}) {
  const { id, art, title, action } = project;
  const isGame = art.kind === 'game';
  const mode: CardLayout =
    layout === 'list' ? 'list' : isGame ? 'game' : project.wide || fill ? 'feature' : 'standard';
  const styles = cardClasses[mode];
  const background = backgrounds[id] ?? 'bg-[#edeef2]';
  const feature = mode === 'feature';
  const thumb = 'object-cover bg-[#efeff3]';
  return (
    <article
      className={[
        'group/tile min-w-0 relative isolate @container',
        styles.article,
        feature && background,
        feature && id === 'parkezy' && 'min-h-[clamp(21rem,29.5vw,26rem)] down-660:min-h-0',
      ]
        .filter(Boolean)
        .join(' ')}
      data-key={id}
      hidden={hidden}
    >
      <div
        className={[
          mode !== 'list' && 'isolate grid place-items-center',
          styles.art,
          mode === 'standard' && background,
          feature && id === 'parkezy' && 'min-[661px]:overflow-visible down-660:bg-[#dbe8ff]',
          feature && id === 'typiq' && 'down-660:bg-[#d9dcd7]',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      >
        <Artwork project={project} />
      </div>
      <img
        className={
          mode === 'list'
            ? 'block w-full h-auto aspect-[1.55] rounded-[.66rem] down-660:aspect-[1.05] ' + thumb
            : 'hidden'
        }
        loading="lazy"
        src={'/assets/' + project.thumb}
        alt=""
      />
      <div
        className={styles.copy + (feature && fill ? ' pr-8 down-850:pr-[.6rem] down-660:pr-0' : '')}
      >
        <p
          className={
            'leading-[1.4] font-normal ' + styles.kind + (feature ? ' text-[#274291]' : '')
          }
        >
          {project.label}
        </p>
        <h2 className={'col-start-1 row-start-1 font-bold ' + styles.title}>
          <ProjectLink id={id} mode={mode}>
            {title}
          </ProjectLink>
        </h2>
        <p className={'col-span-full ' + styles.summary}>{project.line}</p>
        <div className={'flex items-center justify-self-end ' + styles.actions}>
          <span className={detailBase + styles.detail} aria-hidden="true">
            <svg className="flex-none">
              <use href="#plus" />
            </svg>
            View project
          </span>
          <a
            className={visitBase + styles.visit}
            href={project.links[0][1]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={action + ' for ' + title}
          >
            {isGame ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                width="17"
                height="17"
                fill="currentColor"
              >
                <path d="M4 3.9C4 2.7 5.2 2 6.2 2.6L17 8.8c.9.56.9 1.84 0 2.4L6.2 17.4C5.2 18 4 17.3 4 16.1Z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="down-780:hidden"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.05"
                strokeLinecap="round"
              >
                <path d="m10 14 4-4M8 11l-3 3a4.2 4.2 0 0 0 6 6l3-3M16 13l3-3a4.2 4.2 0 0 0-6-6l-3 3" />
              </svg>
            )}
            {action}
          </a>
        </div>
      </div>
    </article>
  );
}
