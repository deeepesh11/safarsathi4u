import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';

interface CtaBandProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryTo?: string;
  image: string;
  imageAlt?: string;
}

/**
 * Shared closing CTA band — use at the end of content pages.
 */
const CtaBand: React.FC<CtaBandProps> = ({
  eyebrow = 'Plan with us',
  title,
  description = 'Tell us your dates and preferences — our concierge will craft a clear, personal itinerary.',
  primaryLabel = 'Contact Concierge',
  primaryTo = '/contact',
  secondaryLabel = 'WhatsApp Us',
  secondaryHref = 'https://wa.me/919601258617',
  secondaryTo,
  image,
  imageAlt = 'Rajasthan travel destination',
}) => {
  const secondary = secondaryTo ? (
    <Link to={secondaryTo} className="btn-ghost-light">
      {secondaryLabel}
    </Link>
  ) : (
    <a
      href={secondaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-ghost-light"
    >
      <MessageCircle size={16} />
      {secondaryLabel}
    </a>
  );

  return (
    <section className="relative overflow-hidden" aria-label="Call to action">
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-royal-blue/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-blue/95 via-royal-blue/80 to-royal-blue/70" />
      </div>

      <div className="relative z-10 section-shell">
        <div className="container-narrow text-center max-w-2xl mx-auto" data-aos="fade-up">
          <span className="section-subheading-light justify-center">
            <span className="section-rule" aria-hidden="true" />
            {eyebrow}
            <span className="section-rule" aria-hidden="true" />
          </span>
          <h2 className="section-heading-light !mb-0 mt-4 text-balance">{title}</h2>
          {description && (
            <p className="text-white/45 font-sans font-light text-sm md:text-base max-w-lg mx-auto mt-6 md:mt-8 leading-relaxed tracking-wide">
              {description}
            </p>
          )}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch sm:items-center gap-3 sm:gap-4 md:gap-5 mt-8 md:mt-10">
            <Link to={primaryTo} className="btn-primary min-h-[48px] w-full sm:w-auto justify-center">
              {primaryLabel}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <div className="w-full sm:w-auto flex justify-center [&_a]:min-h-[48px] [&_a]:w-full [&_a]:sm:w-auto [&_a]:justify-center">
              {secondary}
            </div>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-white/30 font-sans font-semibold">
            Free itinerary · Usually replies within a few hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
