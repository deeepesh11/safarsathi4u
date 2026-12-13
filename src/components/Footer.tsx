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

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Packages', to: '/packages' },
    { label: 'Adventure', to: '/adventure' },
    { label: 'Contact', to: '/contact' },
  ];

  const experiences = [
    { label: 'Heritage Walk Tours', to: '/services' },
    { label: 'Desert Safari', to: '/adventure' },
    { label: 'Palace Visits', to: '/packages' },
    { label: 'Lake Excursions', to: '/packages' },
    { label: 'Custom Itineraries', to: '/contact' },
  ];

  const socials = [
    { icon: Instagram, href: 'https://www.instagram.com/safarsathi4u', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/share/r/1CKLxnoMaA/', label: 'Facebook' },
    { icon: Youtube, href: 'https://youtube.com/@safarsathi4u', label: 'YouTube' },
  ];

  return (
    <footer className="relative overflow-hidden font-sans">
      {/* Newsletter */}
      <section className="relative ss-grain overflow-hidden bg-gradient-to-br from-royal-blue-deep via-[#000F30] to-[#00122E]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute w-[480px] h-[480px] -top-[30%] -right-[8%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
          <div className="absolute w-[360px] h-[360px] -bottom-[40%] left-[5%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.035)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <p className="section-subheading-light justify-center mb-3 !text-[9px] tracking-[0.4em]">
            Royal Dispatch
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20">
            <div className="max-w-lg text-center lg:text-left">
              <h3 className="font-serif font-light text-[clamp(1.6rem,3vw,2.4rem)] text-white leading-snug tracking-wide">
                Stay inspired.{' '}
                <em className="italic ss-gold-text not-italic">Travel stories & exclusive offers.</em>
              </h3>
              <p className="text-[13px] text-white/30 mt-3 font-light tracking-wide">
                Curated tales from Udaipur's lakes, palaces & heritage lanes — delivered gently.
              </p>
            </div>

            {!subscribed ? (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full lg:w-auto min-w-0 lg:min-w-[420px]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-white/[0.035] border border-white/10 border-r-0 text-white text-[13px] font-sans font-light tracking-wide px-5 h-[52px] outline-none focus:border-metallic-gold/40 transition-colors"
                />
                <button type="submit" className="btn-primary !h-[52px] !px-6 !rounded-none shrink-0">
                  Subscribe
                  <Send size={12} />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-4 border border-metallic-gold/25 bg-metallic-gold/[0.07] px-7 py-4">
                <Star size={14} fill="#D4AF37" strokeWidth={0} className="text-metallic-gold shrink-0" />
                <span className="text-[11px] text-metallic-gold font-semibold tracking-[0.2em] uppercase">
                  Welcome to the Royal Circle
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="ss-shimmer-bar h-px" />
      </section>

      {/* Main body */}
      <div className="relative ss-grain overflow-hidden bg-royal-blue-deep">
        <div
          className="absolute pointer-events-none -top-[20%] -left-[10%] w-[60%] pb-[60%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.018)_0%,transparent_65%)]"
          aria-hidden="true"
        />
        <MandalaSilhouette />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-14 lg:gap-10">
            {/* Brand */}
            <div className="lg:col-span-2 space-y-7">
              <Link to="/" className="flex items-center gap-4 group">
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

              <p className="text-[13px] text-white/30 leading-[1.9] font-light max-w-[300px] tracking-wide">
                Crafting bespoke royal experiences in the heart of Udaipur. We don't just provide tours — we create memories steeped in heritage and hospitality.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { icon: <Shield size={10} />, text: 'Verified Business' },
                  { icon: <Clock size={10} />, text: '24/7 Support' },
                  { icon: <Compass size={10} />, text: '100+ Tours' },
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
                    className="ss-social-btn"
                  >
                    <Icon size={14} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigate */}
            <nav aria-label="Footer navigation">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Navigate
              </p>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="ss-link-line text-[13px] text-white/35 font-normal tracking-wide hover:text-metallic-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Experiences */}
            <nav aria-label="Experience links">
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Experiences
              </p>
              <ul className="space-y-4">
                {experiences.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="ss-link-line text-[13px] text-white/35 font-normal tracking-wide hover:text-metallic-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <p className="text-[9px] tracking-[0.32em] text-metallic-gold/65 font-semibold uppercase mb-5">
                Get in Touch
              </p>
              <div className="space-y-3">
                <a href="mailto:safarsathi4u@gmail.com" className="ss-contact-card">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <Mail size={13} strokeWidth={1.2} className="text-metallic-gold/70" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[8px] tracking-[0.2em] text-white/20 font-semibold uppercase mb-1">Email</div>
                    <div className="text-[12px] text-white/45 font-light truncate">safarsathi4u@gmail.com</div>
                  </div>
                </a>

                <a href="tel:+919601258617" className="ss-contact-card">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <Phone size={13} strokeWidth={1.2} className="text-metallic-gold/70" />
                  </div>
                  <div>
                    <div className="text-[8px] tracking-[0.2em] text-white/20 font-semibold uppercase mb-1">Phone</div>
                    <div className="text-[12px] text-white/45 font-light tracking-wide">+91 9601258617</div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 border border-white/[0.05] bg-white/[0.02]">
                  <div className="w-[34px] h-[34px] bg-metallic-gold/[0.07] flex items-center justify-center shrink-0">
                    <MapPin size={13} strokeWidth={1.2} className="text-metallic-gold/70" />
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

        {/* Bottom bar */}
        <div className="relative z-10 border-t border-white/[0.04]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-[10px] text-white/20 tracking-[0.24em] uppercase font-normal">
              &copy; 2026 SafarSathi4U. All Rights Reserved.
            </p>

            <button
              onClick={scrollToTop}
              className="ss-top-btn flex items-center gap-2.5 text-white/25 hover:text-metallic-gold text-[9px] tracking-[0.22em] uppercase font-semibold transition-colors"
              aria-label="Back to top"
            >
              Back to Top
              <span className="w-[30px] h-[30px] border border-white/10 flex items-center justify-center">
                <ChevronUp size={12} />
              </span>
            </button>

            <p className="text-[10px] text-white/15 tracking-[0.2em] font-serif italic font-light">
              Crafted with care in Udaipur
            </p>
          </div>

          <div className="h-0.5 bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-45 ss-shimmer-bar" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
