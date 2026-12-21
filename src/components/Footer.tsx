import { PROFILE } from '../data/content';
import { HomeIcon } from './Icons';

export function Footer() {
  return (
    <footer className="bg-ink text-white dark:bg-shell dark:text-ink">
      <div className="gutter mx-auto w-full max-w-[1180px] border-t border-white/15 dark:border-line">
        <div className="flex flex-col items-center justify-between gap-3 py-8 text-[11px] text-white/40 dark:text-ink/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.alias} — {PROFILE.realName}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 transition-colors hover:text-white dark:hover:text-ink"
          >
            <HomeIcon className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
