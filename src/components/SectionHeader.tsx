import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center' | 'split';
  light?: boolean;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Shared section header — always uses section-subheading + section-heading classes.
 */
const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  action,
  className = '',
}) => {
  const sub = light ? 'section-subheading-light' : 'section-subheading';
  const heading = light ? 'section-heading-light' : 'section-heading';

  if (align === 'split') {
    return (
      <div
        className={`mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 ${className}`}
      >
        <div className="max-w-2xl">
          <span className={sub}>
            <span className="section-rule" aria-hidden="true" />
            {eyebrow}
          </span>
          <h2 className={`${heading} !mb-0`}>{title}</h2>
        </div>
        {(description || action) && (
          <div className="max-w-sm space-y-5">
            {description && (
              <p
                className={`text-sm leading-[1.9] font-sans tracking-wide ${
                  light ? 'text-white/50' : 'text-muted/80'
                }`}
              >
                {description}
              </p>
            )}
            {action}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`mb-14 md:mb-16 ${
        align === 'center' ? 'text-center' : ''
      } ${className}`}
    >
      <span
        className={`${sub} ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="section-rule" aria-hidden="true" />
        {eyebrow}
        {align === 'center' && <span className="section-rule" aria-hidden="true" />}
      </span>
      <h2 className={`${heading} ${align === 'center' ? '!mb-0' : ''}`}>{title}</h2>
      {description && (
        <p
          className={`mt-6 text-[15px] leading-[1.9] font-sans tracking-wide ${
            light ? 'text-white/50' : 'text-muted/80'
          } ${align === 'center' ? 'max-w-xl mx-auto' : 'max-w-lg'}`}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
};

export default SectionHeader;
