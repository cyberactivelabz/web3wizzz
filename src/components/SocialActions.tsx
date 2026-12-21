import { PROFILE } from '../data/content';
import {
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from './Icons';

interface SocialActionsProps {
  dark: boolean;
  onToggleTheme: () => void;
  className: string;
  placement: 'header' | 'menu';
}

const SOCIAL_LINKS = [
  { label: 'GitHub', ariaLabel: 'GitHub profile', href: PROFILE.github, Icon: GithubIcon, external: true },
  { label: 'Resume', ariaLabel: 'Download resume', href: PROFILE.resume, Icon: FileTextIcon, download: true },
  { label: 'X', ariaLabel: 'Profile on X', href: PROFILE.twitter, Icon: XIcon, external: true },
  {
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn profile',
    href: PROFILE.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'Email',
    ariaLabel: 'Email Web3wizzz',
    href: 'mailto:eliasworkspace247@gmail.com?cc=web3wizzz@outlook.com&subject=Web3%20Project%20Inquiry&body=Hi%20there%2C%20I%27d%20like%20to%20discuss%20a%20project...',
    Icon: MailIcon,
  },
];

export function SocialActions({
  dark,
  onToggleTheme,
  className,
  placement,
}: SocialActionsProps) {
  const header = placement === 'header';
  const linkClass = header
    ? 'hidden h-7 w-7 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink sm:flex lg:h-9 lg:w-9'
    : 'flex min-h-11 items-center gap-3 rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-panel';
  const iconClass = header ? 'h-4 w-4' : 'h-4 w-4 shrink-0';

  return (
    <div
      className={className}
      role="group"
      aria-label={header ? 'Social links and display settings' : 'Social links'}
    >
      {SOCIAL_LINKS.map(({ label, ariaLabel, href, Icon, external, download }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          download={download}
          aria-label={header ? ariaLabel : undefined}
          className={linkClass}
        >
          <Icon className={iconClass} />
          {!header && <span>{label}</span>}
        </a>
      ))}
      {header && (
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-panel lg:h-9 lg:w-9"
        >
          {dark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
