import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram, Facebook, Youtube, Phone, Mail, MapPin,
  ChevronUp, Send, Star, Compass, Clock, Shield
} from 'lucide-react';

const MandalaSilhouette = () => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute pointer-events-none select-none right-[-6%] bottom-[-10%] w-[clamp(280px,38vw,520px)] opacity-[0.028]"
    aria-hidden="true"
  >
    <circle cx="200" cy="200" r="195" stroke="#D4AF37" strokeWidth="0.6" />
    <circle cx="200" cy="200" r="175" stroke="#D4AF37" strokeWidth="0.3" />
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16;
      const rad = (angle * Math.PI) / 180;
      const x1 = 200 + Math.cos(rad) * 80;
      const y1 = 200 + Math.sin(rad) * 80;
      const x2 = 200 + Math.cos(rad + 0.2) * 155;
      const y2 = 200 + Math.sin(rad + 0.2) * 155;
      const x3 = 200 + Math.cos(rad - 0.2) * 155;
      const y3 = 200 + Math.sin(rad - 0.2) * 155;
      return (
        <path
          key={i}
          d={`M200 200 Q${x1} ${y1} ${x2} ${y2} Q${200 + Math.cos(rad) * 170} ${200 + Math.sin(rad) * 170} ${x3} ${y3} Z`}
          stroke="#D4AF37"
          strokeWidth="0.5"
          fill="none"
        />
      );
    })}
    <circle cx="200" cy="200" r="18" stroke="#D4AF37" strokeWidth="0.8" />
    <circle cx="200" cy="200" r="9" stroke="#D4AF37" strokeWidth="0.5" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const msg = `New Newsletter Subscriber — SafarSathi4U\n\nEmail: ${email}\n\nSubscribed from safarsathi4u.com`;
    window.open(`https://wa.me/919601258617?text=${encodeURIComponent(msg)}`, '_blank');
    setSubscribed(true);
  };

  const productLinks = [
    { label: 'Packages', to: '/packages' },
    { label: 'Services', to: '/services' },
    { label: 'Adventure', to: '/adventure' },
    { label: 'Custom Itineraries', to: '/contact' },
  ];

  const companyLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const experienceLinks = [
    { label: 'Heritage Walk Tours', to: '/services' },
    { label: 'Desert Safari', to: '/adventure' },
    { label: 'Palace Visits', to: '/packages' },
    { label: 'Lake Excursions', to: '/packages' },
  ];

  const socials = [
    { icon: Instagram, href: 'https://www.instagram.com/safarsathi4u', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/share/r/1CKLxnoMaA/', label: 'Facebook' },
    { icon: Youtube, href: 'https://youtube.com/@safarsathi4u', label: 'YouTube' },
  ];

  return (
    <footer className="relative overflow-hidden font-sans">
      {/* Newsletter CTA band */}
      <section className="relative ss-grain overflow-hidden bg-gradient-to-br from-royal-blue-deep via-[#000F30] to-[#00122E]" aria-label="Newsletter">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute w-[480px] h-[480px] -top-[30%] -right-[8%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
          <div className="absolute w-[360px] h-[360px] -bottom-[40%] left-[5%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.035)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 container-page px-5 sm:px-8 lg:px-12 py-14 md:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-16">
            <div className="max-w-lg w-full">
              <p className="section-subheading-light mb-3 !text-[9px] tracking-[0.4em]">
                Royal Dispatch
              </p>
              <h3 className="font-serif font-light text-[clamp(1.6rem,3vw,2.4rem)] text-white leading-snug tracking-wide text-balance">
                Stay inspired.{' '}
                <em className="italic ss-gold-text not-italic">Travel stories & exclusive offers.</em>
              </h3>
              <p className="text-[13px] text-white/30 mt-3 font-light tracking-wide max-w-md">
                Curated tales from Udaipur&apos;s lakes, palaces & heritage lanes — delivered gently.
              </p>
            </div>

            {!subscribed ? (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row w-full lg:w-auto lg:max-w-md xl:max-w-lg min-w-0 gap-3 sm:gap-0"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 bg-white/[0.035] border border-white/10 sm:border-r-0 text-white text-[13px] font-sans font-light tracking-wide px-5 min-h-[52px] h-[52px] outline-none focus:border-metallic-gold/40 transition-colors"
                />
                <button type="submit" className="btn-primary !h-[52px] !min-h-[52px] !px-6 !rounded-none shrink-0 w-full sm:w-auto">
                  Subscribe
                  <Send size={12} aria-hidden="true" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-4 border border-metallic-gold/25 bg-metallic-gold/[0.07] px-7 py-4">
                <Star size={14} fill="#D4AF37" strokeWidth={0} className="text-metallic-gold shrink-0" aria-hidden="true" />
                <span className="text-[11px] text-metallic-gold font-semibold tracking-[0.2em] uppercase">
                  Welcome to the Royal Circle
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="ss-shimmer-bar h-px" aria-hidden="true" />
      </section>

      {/* Main body — brand + Product / Company / Experiences / Contact */}
      <div className="relative ss-grain overflow-hidden bg-royal-blue-deep">
        <div
          className="absolute pointer-events-none -top-[20%] -left-[10%] w-[60%] pb-[60%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.018)_0%,transparent_65%)]"
          aria-hidden="true"
        />
        <MandalaSilhouette />

        <div className="relative z-10 container-page px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-14 md:pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-7">
              <Link to="/" className="flex items-center gap-4 group min-h-[44px]">
                <div className="p-[3px] bg-gradient-to-br from-metallic-gold/35 to-metallic-gold/[0.07]">
                  <img src="/logo.jpg" alt="SafarSathi4U" className="block w-12 h-12 object-cover" />
                </div>
                <div>
                  <div className="font-serif text-[22px] text-white font-normal tracking-[0.06em] leading-none group-hover:text-metallic-gold transition-colors">
                    SafarSathi4U
                  </div>
                  <div className="text-[8px] tracking-[0.45em] text-metallic-gold/45 font-semibold uppercase mt-1.5">
                    Royal Udaipur Journeys
                  </div>
                </div>
              </Link>

              <p className="text-[13px] text-white/30 leading-[1.9] font-light max-w-[320px] tracking-wide">
                Crafting bespoke royal experiences in the heart of Udaipur. We don&apos;t just provide tours — we create memories steeped in heritage and hospitality.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { icon: <Shield size={10} aria-hidden="true" />, text: 'Verified Business' },
                  { icon: <Clock size={10} aria-hidden="true" />, text: '24/7 Support' },
                  { icon: <Compass size={10} aria-hidden="true" />, text: '100+ Tours' },
                ].map((b) => (
                  <span
                    key={b.text}
                    className="inline-flex items-center gap-1.5 border border-metallic-gold/15 bg-metallic-gold/[0.035] px-3 py-1.5 text-[9px] tracking-[0.16em] font-semibold uppercase text-white/30"
                  >
                    <span className="text-metallic-gold/60">{b.icon}</span>
                    {b.text}
                  </span>
                ))}
              </div>

              <div className="flex gap-2.5 pt-1">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="ss-social-btn !w-11 !h-11 min-w-[44px] min-h-[44px]"
                  >
                    <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Product */}
            <nav className="lg:col-span-2" aria-label="Product">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Product
              </p>
              <ul className="space-y-1">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="ss-link-line inline-flex items-center min-h-[44px] text-[13px] text-white/35 font-normal tracking-wide hover:text-metallic-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav className="lg:col-span-2" aria-label="Company">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Company
              </p>
              <ul className="space-y-1">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="ss-link-line inline-flex items-center min-h-[44px] text-[13px] text-white/35 font-normal tracking-wide hover:text-metallic-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Experiences / Resources */}
            <nav className="lg:col-span-2" aria-label="Experiences">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Experiences
              </p>
              <ul className="space-y-1">
                {experienceLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="ss-link-line inline-flex items-center min-h-[44px] text-[13px] text-white/35 font-normal tracking-wide hover:text-metallic-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="sm:col-span-2 lg:col-span-2">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Get in Touch
              </p>
              <div className="space-y-3">
                <a href="mailto:safarsathi4u@gmail.com" className="ss-contact-card min-h-[44px]">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <Mail size={13} strokeWidth={1.2} className="text-metallic-gold/70" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[8px] tracking-[0.2em] text-white/20 font-semibold uppercase mb-1">Email</div>
                    <div className="text-[12px] text-white/45 font-light truncate">safarsathi4u@gmail.com</div>
                  </div>
                </a>

                <a href="tel:+919601258617" className="ss-contact-card min-h-[44px]">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <Phone size={13} strokeWidth={1.2} className="text-metallic-gold/70" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[8px] tracking-[0.2em] text-white/20 font-semibold uppercase mb-1">Phone</div>
                    <div className="text-[12px] text-white/45 font-light tracking-wide">+91 9601258617</div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 border border-white/[0.05] bg-white/[0.02] min-h-[44px]">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <MapPin size={13} strokeWidth={1.2} className="text-metallic-gold/70" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[8px] tracking-[0.2em] text-white/20 font-semibold uppercase mb-1">Location</div>
                    <div className="text-[12px] text-white/45 font-light">Udaipur, Rajasthan, India</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal / copyright row */}
        <div className="relative z-10 border-t border-white/[0.04]">
          <div className="container-page px-5 sm:px-8 lg:px-12 py-6 md:py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-[10px] text-white/20 tracking-[0.24em] uppercase font-normal text-center sm:text-left">
              &copy; 2026 SafarSathi4U. All Rights Reserved.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="ss-top-btn flex items-center gap-2.5 text-white/25 hover:text-metallic-gold text-[9px] tracking-[0.22em] uppercase font-semibold transition-colors min-h-[44px]"
              aria-label="Back to top"
            >
              Back to Top
              <span className="w-[30px] h-[30px] border border-white/10 flex items-center justify-center">
                <ChevronUp size={12} aria-hidden="true" />
              </span>
            </button>

            <p className="text-[10px] text-white/15 tracking-[0.2em] font-serif italic font-light text-center sm:text-right">
              Crafted with care in Udaipur
            </p>
          </div>

          <div className="h-0.5 bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-45 ss-shimmer-bar" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
