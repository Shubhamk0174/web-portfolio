// Shared utility combinations. Keep complete class names so Tailwind can discover them.
export const pageWidth =
  'm-auto w-[min(85%,73.5rem)] down-1010:w-[88%] down-780:w-[90%] down-660:w-[calc(100%-2.75rem)] down-660:max-w-[32rem] down-375:w-[calc(100%-2.125rem)]';

export const sectionHeading =
  'group/heading flex gap-[.36em] items-center text-[clamp(2.3rem,3.65vw,3.2rem)] leading-[1.14] tracking-[-.056em] font-bold down-660:text-[clamp(1.5rem,6.65vw,2rem)] down-660:gap-[.37em] down-660:tracking-[-.058em]';
export const star =
  'size-[.82em] text-accent shrink-0 [transition:transform_.65s_cubic-bezier(.25,.8,.25,1)] group-hover/heading:transform-[rotate(90deg)]';

export const pill =
  'inline-flex items-center justify-center gap-[.62rem] font-normal [-webkit-text-stroke:.35px] leading-[1.2] tracking-[-.016em] rounded-[4rem] text-white whitespace-nowrap [transition:background-color_.2s,transform_.25s_cubic-bezier(.2,.7,.2,1)] hover:transform-[translateY(-2px)] active:transform-[translateY(1px)]';
export const darkPill =
  pill + ' bg-ink hover:bg-accent px-[1.32rem] down-660:px-4 down-660:gap-[.45rem]';
export const chip =
  'relative leading-[1.4] [-webkit-text-stroke:.2px] rounded-[3rem] text-[#53545e] [transition:color_.2s,background_.2s] hover:bg-mist hover:text-ink aria-pressed:text-accent aria-pressed:bg-[#eaf0ff] aria-pressed:[-webkit-text-stroke:.38px]';
