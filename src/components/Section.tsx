import React from 'react';

type SectionTone = 'ivory' | 'silk' | 'white' | 'royal' | 'transparent';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  ariaLabel?: string;
  tone?: SectionTone;
  size?: 'default' | 'lg' | 'sm';
  contained?: boolean;
  narrow?: boolean;
  className?: string;
  dataAos?: string;
}

const toneClass: Record<SectionTone, string> = {
  ivory: 'bg-ivory',
  silk: 'bg-silk-white',
  white: 'bg-white',
  royal: 'bg-royal-blue',
  transparent: '',
};

const sizeClass = {
  sm: 'section-shell-sm',
  default: 'section-shell',
  lg: 'section-shell-lg',
};

/**
 * Shared page section — consistent padding, background, and max-width container.
 */
const Section: React.FC<SectionProps> = ({
  children,
  id,
  ariaLabel,
  tone = 'transparent',
  size = 'default',
  contained = true,
  narrow = false,
  className = '',
  dataAos,
}) => {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`${sizeClass[size]} ${toneClass[tone]} ${className}`.trim()}
      data-aos={dataAos}
    >
      {contained ? (
        <div className={narrow ? 'container-narrow' : 'container-page'}>
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
};

export default Section;
