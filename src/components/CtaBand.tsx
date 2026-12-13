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
        <div className="container-narrow text-center" data-aos="fade-up">
          <span className="section-subheading-light justify-center">
            <span className="section-rule" aria-hidden="true" />
            {eyebrow}
            <span className="section-rule" aria-hidden="true" />
          </span>
          <h2 className="section-heading-light !mb-0 mt-4">{title}</h2>
          {description && (
            <p className="text-white/45 font-sans font-light text-sm md:text-base max-w-xl mx-auto mt-8 leading-relaxed tracking-wide">
              {description}
            </p>
          )}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mt-10">
            <Link to={primaryTo} className="btn-primary">
              {primaryLabel}
              <ArrowRight size={15} />
            </Link>
            {secondary}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
