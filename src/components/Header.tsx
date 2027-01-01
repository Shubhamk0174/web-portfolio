import Link from 'next/link';
import { contact } from '@/content/profile';
import { darkPill, pageWidth } from './ui/classes';

export default function Header({ homeHref = '#top' }: { homeHref?: string }) {
  const brandClass = 'inline-flex items-center gap-4';
  const brandLabel = contact.name + ' home';
  const brand = (
    <>
      <img
        width="70"
        height="40"
        src="/assets/mark.svg"
        alt=""
        className="w-[4.15rem] down-660:w-[3.4rem]"
      />
      <span className="leading-tight down-660:sr-only">
        <strong className="block text-lg tracking-[-.04em]">{contact.name}</strong>
        <span className="text-sm text-muted">Web design and development</span>
      </span>
    </>
  );
  return (
    <header
      className={
        pageWidth +
        ' flex items-center justify-between gap-3 pt-7 pb-[clamp(3.25rem,5.2vw,5rem)] down-660:pt-5 down-660:pb-10'
      }
    >
      {homeHref.startsWith('#') ? (
        <a href={homeHref} className={brandClass} aria-label={brandLabel}>
          {brand}
        </a>
      ) : (
        <Link href={homeHref} className={brandClass} aria-label={brandLabel}>
          {brand}
        </Link>
      )}
      <nav aria-label="Contact" className="flex items-center gap-8 down-660:gap-4">
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2 hover:text-accent [-webkit-text-stroke:.25px] down-660:justify-center down-660:min-w-10"
        >
          <svg className="size-5 down-660:size-6" aria-hidden="true">
            <use href="#linkedin" />
          </svg>
          <span className="down-660:sr-only">LinkedIn</span>
        </a>
        <a
          href={'mailto:' + contact.email}
          className={darkPill + ' min-h-12 down-660:min-h-11 down-660:text-[.91rem]'}
        >
          <svg className="size-5 down-660:size-[1.08rem]" aria-hidden="true">
            <use href="#letter" />
          </svg>
          Get in touch
        </a>
      </nav>
    </header>
  );
}
