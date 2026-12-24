import { PROFILE } from '../data/content';
import {
  FileTextIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from './Icons';

interface SocialActionsProps {
  dark: boolean;
  onToggleTheme: () => void;
  className: string;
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
    label: 'Instagram',
    ariaLabel: 'Instagram profile',
    href: 'https://www.instagram.com/wizzy.dev242',
    Icon: InstagramIcon,
    external: true,
  },
];

export function SocialActions({ dark, onToggleTheme, className }: SocialActionsProps) {
  return (
    <div
      className={className}
      role="group"
      aria-label="Social links and display settings"
    >
      {SOCIAL_LINKS.map(({ label, ariaLabel, href, Icon, external, download }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          download={download}
          aria-label={ariaLabel}
          className="hidden h-7 w-7 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink sm:flex lg:h-9 lg:w-9"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-panel lg:h-9 lg:w-9"
      >
        {dark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
      </button>
    </div>
  );
}
