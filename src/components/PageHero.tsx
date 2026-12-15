import React from 'react';

interface PageHeroProps {
  /** Page context label — not a substitute for the brand */
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  /** Brand is always a hero-level signal (design system rule) */
  brand?: string;
  align?: 'center' | 'left';
  /** tall ≈ homepage presence; default for content pages; compact for utility */
  size?: 'tall' | 'default' | 'compact';
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Shared page hero — full-bleed media + brand + one headline + one line + CTA.
 * First viewport budget: brand, headline, support, CTA group, dominant image.
 * Do not put stats, promos, or secondary marketing in the hero.
 */
const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  brand = 'SafarSathi4U',
  align = 'left',
  size = 'default',
  actions,
  children,
}) => {
  const sizeClass =
    size === 'tall'
      ? 'page-hero page-hero--tall'
      : size === 'compact'
        ? 'page-hero page-hero--compact'
        : 'page-hero';

  const contentClass =
    align === 'center' ? 'page-hero-content-center' : 'page-hero-content';

  return (
    <section className={sizeClass} aria-label="Page hero">
      <div className="page-hero-media">
        <img src={image} alt={imageAlt} loading="eager" />
        <div className="page-hero-overlay" aria-hidden="true" />
      </div>

      <div className={contentClass}>
        <div className={align === 'center' ? 'max-w-3xl mx-auto' : 'max-w-3xl'}>
          <p
            className={`font-serif text-[clamp(1.75rem,4vw,2.75rem)] text-metallic-gold font-light tracking-[0.03em] mb-5 ${
              align === 'center' ? 'text-center' : ''
            }`}
          >
            {brand}
          </p>

          <div
            className={`inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-white/55 mb-6 font-semibold ${
              align === 'center' ? 'justify-center w-full' : ''
            }`}
          >
            <span className="section-rule" aria-hidden="true" />
            {eyebrow}
            {align === 'center' && <span className="section-rule" aria-hidden="true" />}
          </div>

          <h1
            className={`font-serif text-[clamp(2.4rem,6.5vw,4.5rem)] font-light leading-[1.05] text-white mb-6 tracking-[-0.02em] text-balance ${
              align === 'center' ? 'text-center' : ''
            }`}
          >
            {title}
          </h1>

          <p
            className={`text-white/65 text-[15px] md:text-base font-sans font-light leading-[1.85] border-t border-white/15 pt-7 ${
              align === 'center' ? 'max-w-xl mx-auto text-center' : 'max-w-md'
            }`}
          >
            {description}
          </p>

          {actions && (
            <div
              className={`flex flex-col sm:flex-row flex-wrap gap-4 mt-10 ${
                align === 'center' ? 'justify-center sm:justify-center' : ''
              }`}
            >
              {actions}
            </div>
          )}

          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
