import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/contact/Footer';
import Symbols from '@/components/ui/Symbols';
import { darkPill, pageWidth } from '@/components/ui/classes';

export const metadata: Metadata = {
  title: 'Page not found — Shubham Kumar',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <>
      <Symbols />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-white focus:px-4 focus:py-2"
        href="#not-found"
      >
        Skip to content
      </a>
      <Header homeHref="/" />
      <main id="not-found" className={pageWidth}>
        <section
          aria-labelledby="not-found-heading"
          className="group/heading grid grid-cols-[minmax(0,48%)_minmax(0,52%)] items-stretch overflow-hidden rounded-[1.4rem] bg-[#eaf0ff] down-780:grid-cols-1 down-660:rounded-[1rem]"
        >
          <div className="flex flex-col items-start justify-center py-[clamp(2.4rem,4.5vw,4rem)] pl-[clamp(2.2rem,4vw,3.8rem)] pr-8 down-780:order-2 down-780:p-[clamp(1.65rem,4vw,2.4rem)] down-660:p-6">
            <p className="text-[.93rem] leading-[1.4] text-[#274291] [-webkit-text-stroke:.32px]">
              Error 404
            </p>
            <h1
              id="not-found-heading"
              className="mt-4 mb-[.85rem] text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold leading-[1.04] tracking-[-.065em] text-ink text-balance down-660:text-[clamp(1.9rem,8vw,2.5rem)]"
            >
              This page isn’t here.
            </h1>
            <p className="max-w-[23em] text-[clamp(1.02rem,1.35vw,1.2rem)] leading-[1.45] tracking-[-.025em] text-[#353f58] text-pretty">
              The link may be broken or the page may have moved. Head back home to explore my
              selected websites and 3D work.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 down-660:mt-6 down-660:gap-3">
              <Link
                href="/"
                className={darkPill + ' min-h-12 down-660:min-h-11 down-660:text-[.91rem]'}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-4 flex-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 10H4m5-5-5 5 5 5" />
                </svg>
                Back to home
              </Link>
              <Link
                href="/#work"
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 text-[.95rem] text-ink [-webkit-text-stroke:.3px] [transition:color_.2s] hover:text-accent hover:underline underline-offset-4 down-660:text-[.91rem]"
              >
                View featured work
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="relative grid min-h-[clamp(21rem,31vw,27rem)] place-items-center overflow-hidden bg-[#dbe8ff] p-8 select-none down-780:order-1 down-780:min-h-[clamp(12rem,38vw,17rem)] down-660:p-6"
          >
            <div className="flex items-center justify-center gap-[clamp(.25rem,1.2vw,.9rem)] text-[clamp(4.5rem,11vw,9.5rem)] font-bold leading-none tracking-[-.08em] text-ink down-780:text-[clamp(3.75rem,17vw,6.75rem)]">
              <span>4</span>
              <svg
                className="mx-[.04em] size-[.72em] shrink-0 text-accent [transition:transform_.65s_cubic-bezier(.25,.8,.25,1)] group-hover/heading:transform-[rotate(90deg)]"
                aria-hidden="true"
              >
                <use href="#spark" />
              </svg>
              <span>4</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
