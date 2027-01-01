import { pill, chip } from '@/components/ui/classes';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/content/types';
import { advance, dismiss } from './navigation';

const paragraph = 'text-[1rem] leading-[1.55] my-[.9rem] text-[#464851]';
function ProjectMedia({ project }: { project: Project }) {
  const [index, select] = useState(0);
  const [file, label] = project.shots[index];
  const portrait = project.id === 'parkezy' && index > 0;
  const panel = portrait ? 'grid place-items-center p-4 bg-[#edf2ff]' : 'bg-[#eef0f6]';
  const shape = portrait
    ? 'h-[min(26rem,50vh)] w-auto rounded-[1.1rem] shadow-[0_6px_24px_#1819251c] down-780:h-[min(21rem,43vh)]'
    : 'w-full aspect-auto';
  return (
    <div className="min-w-0 sticky top-0 pb-[.3rem] down-780:static down-780:w-full down-780:pb-0">
      <div
        className={
          'relative @container overflow-hidden rounded-[1rem] w-full down-780:rounded-[.8rem] ' +
          panel
        }
        data-name={project.id}
      >
        <img
          className={
            'max-w-none object-contain [transition:transform_.38s,transform-origin_.38s] ' + shape
          }
          src={'/assets/' + file}
          alt={project.title + ' — ' + label}
        />
      </div>
      {project.shots.length > 1 && (
        <div
          className="flex gap-1 items-center justify-center mt-[.8rem] flex-wrap down-660:gap-0 down-660:justify-between"
          role="group"
          aria-label="Project images"
        >
          {project.shots.map(([, name], i) => (
            <button
              type="button"
              key={name}
              className={
                chip +
                ' min-h-[2.1rem] py-[.48rem] px-3 text-[.91rem] down-660:py-[.44rem] down-660:px-[.62rem] down-660:text-[.88rem] down-385:px-[.4rem]'
              }
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export default function ProjectDialog({ project, next }: { project: Project; next: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const modal = dialog.current!;
    const previous = document.activeElement;
    modal.showModal();
    return () => {
      modal.close();
      if (previous instanceof HTMLElement && previous !== document.body)
        previous.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    if (shell.current) shell.current.scrollTop = 0;
  }, [project.id]);
  return (
    <dialog
      aria-labelledby="case-title"
      id="case"
      className="m-auto w-[min(70rem,94vw)] pt-[3.75rem] px-[.55rem] pb-[1.15rem] rounded-[1.6rem] text-ink bg-white max-h-[90dvh] overflow-hidden overscroll-contain backdrop:bg-[rgb(5_8_24/.49)] backdrop:backdrop-blur-[5px] open:animate-dialog down-780:max-w-[32rem] down-780:rounded-[1.3rem]"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const box = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < box.left ||
          e.clientX > box.right ||
          e.clientY < box.top ||
          e.clientY > box.bottom
        )
          dismiss();
      }}
    >
      <button
        className="grid place-items-center rounded-[50%] w-[2.45rem] aspect-square bg-mist absolute top-[.66rem] right-4 z-[2] hover:bg-[#e6e7ec] [&_svg]:size-6 [&_svg]:transform-[rotate(45deg)]"
        aria-label="Close project"
        ref={close}
        onClick={dismiss}
      >
        <svg aria-hidden="true">
          <use href="#plus" />
        </svg>
      </button>
      <div
        className="overflow-auto overscroll-contain max-h-[calc(90dvh-4.9rem)] px-[clamp(.7rem,2.2vw,1.75rem)] pb-1 [scrollbar-width:thin] [scrollbar-color:#babec7_transparent] focus-visible:-outline-offset-2 focus-visible:rounded-[.5rem] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:bg-[#babec7] [&::-webkit-scrollbar-thumb]:rounded-[8px] [&::-webkit-scrollbar-track]:bg-transparent down-780:relative"
        tabIndex={0}
        role="region"
        aria-label="Project details"
        ref={shell}
      >
        <div className="grid grid-cols-[1.1fr_1fr] gap-[2.3rem] items-start mb-[1.3rem] down-950:gap-[1.5rem] down-780:flex down-780:flex-col">
          <ProjectMedia key={project.id} project={project} />
          <div className="pr-[.55rem] down-780:pr-0">
            <p className="text-[.93rem] leading-[1.55] font-bold tracking-[-.02em] text-accent mt-[.2rem] mb-[.6rem]">
              {project.label}
            </p>
            <h2
              className="flex gap-[.36em] items-center font-bold mb-[1.15rem] leading-[1.06] text-[clamp(2.2rem,3.1vw,2.86rem)] tracking-[-.06em] down-660:gap-[.37em]"
              id="case-title"
            >
              {project.title}
            </h2>
            <p className={paragraph}>{project.intro}</p>
            <p className={paragraph}>{project.build}</p>
            <p className={paragraph}>{project.note}</p>
            <p className="text-[#20222a] text-[.94rem] pt-[.4rem] font-bold leading-[1.5] my-[.9rem]">
              {project.stack}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6 down-780:mt-4">
              {project.links.map(([text, url], i) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    i
                      ? 'text-accent font-bold text-[.95rem] hover:underline'
                      : pill + ' bg-accent hover:bg-[#1037dc] min-h-[2.75rem] text-[.96rem] px-5'
                  }
                >
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-3 gap-4 [&_button]:py-2 [&_button]:text-[.955rem] [&_button:hover]:underline [&_button:hover]:underline-offset-4">
          <button type="button" onClick={dismiss}>
            All projects
          </button>
          <button type="button" className="text-accent font-bold" onClick={() => advance(next.id)}>
            Next project
          </button>
        </div>
      </div>
    </dialog>
  );
}
