import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  children,
}: SectionHeadingProps) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : undefined}>
      <div
        className={`flex flex-wrap items-end gap-x-5 gap-y-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <h2 className="display text-[clamp(2.25rem,6vw,4.25rem)] text-muted">
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`mt-4 max-w-[46ch] text-sm leading-relaxed text-muted ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}

      {children}
    </Reveal>
  );
}
