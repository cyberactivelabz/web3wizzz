import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/content';
import { CloseIcon, MenuIcon, MinusIcon, PlusIcon } from './Icons';
import { SocialActions } from './SocialActions';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/70 shadow-sm backdrop-blur-xl backdrop-saturate-150">
      <nav
        className="mx-auto flex min-h-14 w-full max-w-[1180px] flex-wrap items-center justify-between gap-y-2 px-3 py-2 sm:flex-nowrap sm:px-4 md:px-8 lg:px-16"
        aria-label="Primary"
      >
        <a href="#top" className="whitespace-nowrap text-ink">
          <span className="brand-mark text-[1.05rem] leading-none min-[360px]:text-lg md:text-[1.65rem]">
            {PROFILE.alias}
          </span>
        </a>

        {/* Pill navigation, as on the reference sheet */}
        <ul className="hidden items-center gap-1 rounded-full border border-line p-1 sm:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="pill pill-idle border-transparent hover:bg-shell sm:px-2 sm:py-1 sm:text-xs md:px-3 md:py-1.5 lg:px-5 lg:py-2 lg:text-[13px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-px min-[360px]:gap-0.5 sm:ml-0 sm:gap-1">
          <SocialActions
            dark={dark}
            onToggleTheme={onToggleTheme}
            className="flex items-center gap-px min-[360px]:gap-0.5 sm:gap-1"
            placement="header"
          />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink min-[360px]:h-8 min-[360px]:w-8 sm:hidden"
          >
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-b border-line bg-surface/80 backdrop-blur-xl sm:hidden"
          >
            <div className="gutter mx-auto w-full max-w-[1180px] py-4">
              <ul>
                {LINKS.map((link) => (
                  link.href === '#contact' ? (
                    <li key={link.href} className="border-b border-line last:border-0">
                      <button
                        type="button"
                        onClick={() => setContactOpen((current) => !current)}
                        aria-expanded={contactOpen}
                        aria-controls="mobile-contact-options"
                        className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold tracking-display"
                      >
                        Contact
                        <span aria-hidden="true">
                          {contactOpen ? (
                            <MinusIcon className="h-4 w-4" />
                          ) : (
                            <PlusIcon className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {contactOpen && (
                          <motion.div
                            id="mobile-contact-options"
                            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={reduce ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden pb-4"
                          >
                            <SocialActions
                              dark={dark}
                              onToggleTheme={onToggleTheme}
                              className="grid grid-cols-2 gap-2"
                              placement="menu"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={link.href} className="border-b border-line last:border-0">
                      <a
                        href={link.href}
                        onClick={() => {
                          setOpen(false);
                          setContactOpen(false);
                        }}
                        className="block py-4 text-lg font-semibold tracking-display"
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
