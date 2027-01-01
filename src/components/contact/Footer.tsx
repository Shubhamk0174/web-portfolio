import { contact } from '@/content/profile';
import { pageWidth } from '@/components/ui/classes';
import CopyEmail from './CopyEmail';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-accent text-white mt-[clamp(4rem,7vw,7rem)] pt-[clamp(3rem,5.5vw,5rem)] pb-7 [&_a:hover]:underline [&_a]:underline-offset-4 [&_:focus-visible]:outline-white!"
    >
      <div className={pageWidth}>
        <h2 className="font-bold text-[clamp(2.45rem,5.3vw,5.4rem)] tracking-[-.065em] leading-[1.05] text-balance">
          Have a project in mind?
        </h2>
        <div className="mt-6 flex items-center justify-between gap-5 flex-wrap text-[clamp(1.12rem,1.65vw,1.4rem)] down-660:text-[clamp(.875rem,4.1vw,1.15rem)] [-webkit-text-stroke:.3px]">
          <div className="flex items-center gap-3 down-385:gap-2">
            <a
              id="email"
              className="tracking-[-.03em] wrap-anywhere"
              href={'mailto:' + contact.email}
            >
              {contact.email}
            </a>
            <CopyEmail />
          </div>
          <a
            className="inline-flex items-center gap-2"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg aria-hidden="true" className="size-[1.12em]">
              <use href="#linkedin" />
            </svg>
            LinkedIn
          </a>
        </div>
        <div className="mt-12 flex justify-between items-center border-t border-white/30 pt-6 gap-2 text-[.95rem] down-660:text-[.84rem]">
          <span>
            © {new Date().getFullYear()} {contact.name}
          </span>
          <a className="inline-flex items-center gap-1" href="#top">
            Back to top{' '}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-4"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M10 17V3m-6 6 6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
