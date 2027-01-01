// Each presentation has the same slots. The gallery chooses the presentation at render time.
export type CardLayout = 'list' | 'standard' | 'feature' | 'game';
type Slot =
  'article' | 'art' | 'copy' | 'kind' | 'title' | 'summary' | 'actions' | 'detail' | 'visit';

const action =
  'inline-flex items-center [-webkit-text-stroke:.3px] whitespace-nowrap [transition:background_.2s,color_.2s] ';
export const detailBase =
  action +
  'rounded-[2rem] group-has-[[data-project-link]:hover]/tile:bg-accent! group-has-[[data-project-link]:hover]/tile:text-white! group-has-[[data-project-link]:hover]/tile:border-accent ';
export const visitBase = action + 'relative z-[3] hover:underline hover:underline-offset-4 ';

const gridCopy = 'grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-[.4rem] items-start';
const mobileCopy =
  'down-660:grid down-660:grid-cols-[minmax(0,1fr)_auto] down-660:gap-x-4 down-660:gap-y-[.4rem] down-660:items-start down-660:p-0 down-660:mt-4';
const mobileTitle =
  ' down-660:text-[1.47rem] down-660:leading-[1.14] down-660:tracking-[-.049em] down-660:m-0 down-660:max-w-none';
const mobileSummary =
  ' down-660:text-[#50545c] down-660:text-[1rem] down-660:leading-[1.45] down-660:tracking-[-.02em] down-660:max-w-none';
const mobileDetail =
  ' down-660:top-[.78rem] down-660:right-[.78rem] down-660:size-[2.32rem] down-660:p-0 down-660:text-[0px] down-660:gap-0 down-660:justify-center down-660:absolute down-660:bg-white down-660:text-ink down-660:shadow-[0_1px_6px_#00000016] down-660:[&_svg]:block down-660:[&_svg]:size-[1.2rem]';
const mobileVisit =
  ' down-660:text-accent down-660:pt-[.27rem] down-660:pb-0 down-660:text-[.91rem]';

export const backgrounds: Record<string, string> = {
  parkezy: 'bg-[#dbe8ff]',
  typiq: 'bg-[#d9dcd7]',
  verbena: 'bg-[#f7e6d8]',
  halide: 'bg-[#efe2d8]',
  nivaas: 'bg-[#ede6d5]',
};
export const cardClasses: Record<CardLayout, Record<Slot, string>> = {
  list: {
    article:
      'grid py-5 border-t border-line grid-cols-[7rem_1fr] items-center gap-[1.4rem] down-660:grid-cols-[21%_1fr] down-660:gap-[.9rem] down-660:py-[1.05rem]',
    art: 'hidden',
    copy: 'grid items-center grid-cols-[1.4fr_1fr_auto] gap-4 down-1070:grid-cols-[1fr_auto] down-1070:gap-[.2rem]',
    title: 'text-[1.41rem] tracking-[-.046em] leading-[1.15] down-660:text-[1.07rem]',
    kind: 'col-start-2 row-start-1 text-[1rem] text-[#515661] down-1070:col-start-1 down-1070:row-start-2 down-660:text-[.875rem]',
    summary: 'hidden',
    actions:
      'col-start-3 row-start-1 justify-between w-64 gap-3 self-start down-1070:w-auto down-1070:gap-4 down-1070:col-start-2 down-1070:row-[1/3] down-1070:self-center',
    detail:
      'gap-[.45rem] text-[.92rem] border border-[#dadde2] py-2 px-[.85rem] down-660:text-[0px] down-660:justify-center down-660:p-0 down-660:size-[2.05rem] down-660:gap-0 [&_svg]:size-[1.07rem]',
    visit: 'gap-[.45rem] text-[.92rem] py-2 text-accent down-780:text-[.91rem] down-660:hidden',
  },
  standard: {
    article: 'block',
    art: 'relative col-span-full aspect-[1.69] rounded-[1.25rem] overflow-hidden down-660:aspect-[1.52] down-660:rounded-[1rem]',
    copy: gridCopy + ' mt-[1.4rem] down-950:mt-[1.05rem] down-660:mt-4',
    title:
      'text-[clamp(1.58rem,2.1vw,2rem)] tracking-[-.054em] leading-[1.15] down-780:text-[1.48rem]' +
      mobileTitle,
    kind: 'hidden col-start-1 row-start-2 text-[.9rem] text-[#515661]',
    summary:
      'text-[1.03rem] leading-[1.42] text-[#494e58] max-w-[31rem] tracking-[-.022em] down-780:text-[1rem]' +
      mobileSummary,
    actions: 'col-start-2 row-start-1 self-start gap-3',
    detail:
      'absolute top-4 right-4 size-10 bg-white text-[0px] justify-center shadow-[0_1px_6px_#00000016] [&_svg]:size-[1.3rem]',
    visit:
      'gap-[.45rem] text-[.92rem] pt-[.27rem] pb-2 text-accent down-780:text-[.91rem]' +
      mobileVisit,
  },
  feature: {
    article:
      'col-span-full grid grid-cols-[42%_58%] items-stretch rounded-[1.4rem] overflow-hidden down-660:block down-660:bg-transparent down-660:rounded-none down-660:overflow-visible',
    art: 'relative col-start-2 row-start-1 overflow-hidden down-660:aspect-[1.52] down-660:rounded-[1rem]',
    copy:
      'col-start-1 row-start-1 flex flex-col items-start justify-center py-[clamp(2.1rem,4vw,3.65rem)] pl-[clamp(2.4rem,4vw,3.8rem)] down-950:pl-[1.65rem] ' +
      mobileCopy,
    title:
      'text-[clamp(2.8rem,4.25vw,4rem)] tracking-[-.07em] mt-4 mb-[.8rem] leading-[1.04]' +
      mobileTitle,
    kind: 'text-[.93rem] [-webkit-text-stroke:.32px] down-660:hidden',
    summary:
      'text-[#353f58] text-[clamp(1.12rem,1.47vw,1.32rem)] leading-[1.45] tracking-[-.03em] max-w-[19em]' +
      mobileSummary,
    actions:
      'col-start-2 row-[1/3] self-start mt-[1.8rem] gap-[1.35rem] down-950:gap-4 mid-card:gap-[.9rem] mid-card:text-[.9rem] down-660:mt-0 down-660:row-[1]',
    detail:
      'gap-[.45rem] text-[.92rem] py-[.8rem] px-[1.3rem] bg-ink text-white [&_svg]:hidden mid-card:py-[.7rem] mid-card:px-4' +
      mobileDetail,
    visit: 'gap-[.45rem] text-[.92rem] text-ink py-2 down-780:text-[.91rem]' + mobileVisit,
  },
  game: {
    article:
      'col-span-full grid grid-cols-[1fr] items-stretch overflow-hidden rounded-[1.35rem] bg-[#0b1320] text-white',
    art: 'absolute [grid-area:1/1] inset-0 size-full overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(5,10,19,.89),rgba(5,10,19,.68)_29%,rgba(5,10,19,.08)_63%,transparent),linear-gradient(0deg,rgba(4,8,15,.46),transparent_46%)] down-660:after:bg-[linear-gradient(to_top,#060c15ed_0%,#060c15b8_39%,#060c1540_62%,transparent_76%)]',
    copy: '[grid-area:1/1] flex flex-col items-start justify-center p-[clamp(1.75rem,4.6cqw,3.5rem)] min-h-[46cqw] z-[1] down-660:min-h-[clamp(25rem,112cqw,29rem)] down-660:p-[1.4rem] down-660:justify-end down-355:p-4',
    kind: 'block text-[clamp(.9rem,1.55cqw,1.04rem)] text-[#ffdf91] [-webkit-text-stroke:.32px]',
    title:
      'mt-[.82rem] mb-[.9rem] text-[clamp(2.35rem,5.6cqw,4.25rem)] max-w-[7.3em] tracking-[-.06em] leading-[1.01] down-660:text-[clamp(1.56rem,8.7cqw,2.55rem)] down-660:max-w-none down-660:mt-[.46rem] down-660:mb-[.6rem]',
    summary:
      'text-[#fafafa] text-[clamp(1rem,1.74cqw,1.23rem)] max-w-[min(41cqw,19em)] leading-[1.45] tracking-[-.022em] text-pretty down-660:max-w-[20em]',
    actions:
      'mt-[clamp(1.1rem,2.6cqw,1.9rem)] gap-[clamp(1rem,2.4cqw,1.6rem)] flex-wrap mid-card:text-[.9rem] down-355:gap-3',
    detail:
      'py-[.8rem] px-5 bg-white text-ink text-[.95rem] [&_svg]:hidden down-660:py-[.73rem] down-660:px-4',
    visit:
      'py-[.7rem] text-white text-[.95rem] gap-[.34rem] min-h-[2.8rem] focus-visible:outline-white [&_svg]:flex-none',
  },
};
