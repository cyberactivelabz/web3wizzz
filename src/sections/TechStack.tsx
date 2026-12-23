import { Icon } from '@iconify/react';
import adobePhotoshopLogo from '@iconify-icons/logos/adobe-photoshop';
import metamaskIconLogo from '@iconify-icons/logos/metamask-icon';
import foundryLogo from '../assets/foundry-icon.png';
import {
  siAlchemy,
  siDocker,
  siFigma,
  siFramer,
  siGo,
  siGnubash,
  siLinux,
  siPostgresql,
  siReact,
  siRust,
  siSolidity,
  siTailwindcss,
  siWagmi,
  siWeb3dotjs,
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

type StackItem =
  | { label: string; simpleIcon: SimpleIcon }
  | { label: string; iconifyIcon: typeof adobePhotoshopLogo }
  | { label: string; imageIcon: string };

const STACK: StackItem[] = [
  { label: 'Go', simpleIcon: siGo },
  { label: 'Rust', simpleIcon: siRust },
  { label: 'Solidity', simpleIcon: siSolidity },
  { label: 'Tailwind CSS', simpleIcon: siTailwindcss },
  { label: 'Web3.js', simpleIcon: siWeb3dotjs },
  { label: 'Wagmi v2', simpleIcon: siWagmi },
  { label: 'Linux', simpleIcon: siLinux },
  { label: 'Bash', simpleIcon: siGnubash },
  { label: 'React', simpleIcon: siReact },
  { label: 'Postgres', simpleIcon: siPostgresql },
  { label: 'Framer', simpleIcon: siFramer },
  { label: 'Figma', simpleIcon: siFigma },
  { label: 'Photoshop', iconifyIcon: adobePhotoshopLogo },
  { label: 'Docker', simpleIcon: siDocker },
  { label: 'Foundry', imageIcon: foundryLogo },
  { label: 'Alchemy', simpleIcon: siAlchemy },
  { label: 'MetaMask', iconifyIcon: metamaskIconLogo },
];

function StackIcon({ item }: { item: StackItem }) {
  if ('simpleIcon' in item) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="stack-marquee__logo h-10 w-10 shrink-0"
        fill="currentColor"
        role="img"
        aria-label={item.label}
      >
        <path d={item.simpleIcon.path} />
      </svg>
    );
  }

  if ('iconifyIcon' in item) {
    return (
      <span
        className="stack-marquee__logo stack-marquee__logo--brand flex h-10 w-10 shrink-0 items-center justify-center"
        role="img"
        aria-label={item.label}
      >
        <Icon icon={item.iconifyIcon} className="h-full w-full" aria-hidden="true" />
      </span>
    );
  }

  return (
    <img
      src={item.imageIcon}
      alt={item.label}
      className="stack-marquee__logo stack-marquee__logo--image h-10 w-10 object-contain"
    />
  );
}

export function TechStack() {
  return (
    <section aria-labelledby="tech-stack-heading" className="py-10 sm:py-12">
      <div className="mx-6 max-w-3xl py-4 sm:mx-auto">
        <h2
          id="tech-stack-heading"
          className="display mb-6 text-center text-[clamp(2.25rem,6vw,4.25rem)] text-muted"
        >
          Tech Stack
        </h2>
        <p className="mx-auto mb-6 max-w-[52ch] text-center text-sm leading-relaxed text-muted">
          A focused toolkit for building secure smart contracts and reliable, end-to-end Web3 products.
        </p>
        <div className="stack-marquee">
          <div className="stack-marquee__track">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                className="stack-marquee__group"
                aria-label={duplicate ? undefined : 'Technology stack'}
                aria-hidden={duplicate}
              >
                {STACK.map((item) => (
                  <li
                    key={item.label}
                    className="flex h-12 w-12 shrink-0 items-center justify-center"
                  >
                    <StackIcon item={item} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
