import React, { useEffect, useState } from 'react';
import {
  Mail, Phone, MapPin, Send, MessageSquare, Clock, ShieldCheck, CheckCircle2, ArrowRight,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { PageHero, SectionHeader, Section } from '../components';

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    month: '',
    travelers: '2',
    tripType: 'Heritage & Culture',
    budget: 'Standard',
    message: '',
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello SafarSathi4U\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nTrip Type: ${formData.tripType}\nBudget: ${formData.budget}\nMonth: ${formData.month || 'Flexible'}\nTravelers: ${formData.travelers}\n\nMessage: ${formData.message || '—'}`;
    window.open(`https://wa.me/919601258617?text=${encodeURIComponent(message)}`, '_blank');
    setFormSubmitted(true);
  };

  const channels = [
    {
      icon: Phone,
      title: 'Call',
      detail: '+91 9601258617',
      sub: 'Primary line',
      href: 'tel:+919601258617',
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      detail: '+91 9829629697',
      sub: 'Fastest reply',
      href: 'https://wa.me/919829629697',
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'safarsathi4u@gmail.com',
      sub: 'Detailed quotes',
      href: 'mailto:safarsathi4u@gmail.com',
    },
  ];

  return (
    <div className="bg-ivory overflow-x-hidden">
      <PageHero
        eyebrow="Contact"
        title={<>Request a free Rajasthan itinerary</>}
        description="Share dates and destinations — we reply on WhatsApp with a day-by-day plan and clear cost outline."
        image="https://images.unsplash.com/photo-1590766940554-634a7ed41450?w=1920&q=90"
        imageAlt="Udaipur palace at dusk"
        actions={
          <>
            <a href="#inquiry-form" className="btn-primary">
              Start inquiry <ArrowRight size={14} />
            </a>
            <a
              href="https://wa.me/919601258617"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <MessageSquare size={14} /> WhatsApp
            </a>
          </>
        }
      />

      <Section id="inquiry-form" tone="ivory" size="lg" className="scroll-mt-24" ariaLabel="Inquiry form">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Channels — second on mobile for conversion */}
          <aside className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-right">
            <SectionHeader
              eyebrow="Reach us"
              title={<>Pick the channel that suits <em>you</em></>}
              description="Most guests start on WhatsApp. Use the form if you want a structured brief first."
              className="!mb-10"
            />

            <div className="space-y-4 mb-10">
              {channels.map((ch) => (
                <a
                  key={ch.title}
                  href={ch.href}
                  target={ch.href.startsWith('http') ? '_blank' : undefined}
                  rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-5 min-h-[72px] border border-royal-blue/8 bg-white hover:border-metallic-gold/30 transition-colors"
                >
                  <span className="w-12 h-12 bg-royal-blue text-metallic-gold flex items-center justify-center shrink-0">
                    <ch.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-lg text-royal-blue font-light">{ch.title}</span>
                    <span className="block text-sm text-royal-blue/80 font-sans truncate">{ch.detail}</span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-muted/50 font-semibold mt-1">{ch.sub}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-royal-blue/10 pt-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-metallic-gold font-semibold mb-2 inline-flex items-center gap-2">
                  <Clock size={12} aria-hidden="true" /> Hours
                </p>
                <p className="font-serif text-lg text-royal-blue font-light">Mon — Sat</p>
                <p className="text-muted/60 text-sm mt-1">10:00 AM — 7:00 PM IST</p>
                <p className="text-muted/50 text-xs mt-3">Sunday by appointment</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-metallic-gold font-semibold mb-2 inline-flex items-center gap-2">
                  <MapPin size={12} aria-hidden="true" /> Base
                </p>
                <p className="font-serif text-lg text-royal-blue font-light">Udaipur, Rajasthan</p>
                <p className="text-muted/60 text-sm mt-1">Planning hub for Mewar & circuits</p>
              </div>
            </div>

            <p className="mt-8 text-[13px] text-muted/65 leading-relaxed flex items-start gap-2">
              <ShieldCheck size={16} className="text-metallic-gold shrink-0 mt-0.5" aria-hidden="true" />
              We aim to reply within a few hours on business days. Details are used only to plan your trip.
            </p>
          </aside>

          {/* Form — first on mobile */}
          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-left">
            <div className="bg-royal-blue text-white p-8 md:p-10 lg:p-12 relative">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-70" aria-hidden="true" />

              {!formSubmitted ? (
                <>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-metallic-gold/80 font-semibold mb-3">
                    Free itinerary request
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-3">
                    Tell us where you want to go
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-md">
                    Submitting opens WhatsApp with your brief ready to send.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="form-input-dark !text-lg"
                          placeholder="Your full name"
                          autoComplete="name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="form-input-dark !text-lg"
                          placeholder="you@email.com"
                          autoComplete="email"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                        WhatsApp number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input-dark !text-lg"
                        placeholder="+91 …"
                        autoComplete="tel"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="tripType" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Trip type
                        </label>
                        <select
                          id="tripType"
                          name="tripType"
                          value={formData.tripType}
                          onChange={handleChange}
                          className="form-input-dark !text-lg cursor-pointer [&>option]:bg-royal-blue"
                        >
                          <option>Heritage & Culture</option>
                          <option>Adventure</option>
                          <option>Honeymoon</option>
                          <option>Family</option>
                          <option>Custom / Not sure</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="travelers" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Travelers
                        </label>
                        <select
                          id="travelers"
                          name="travelers"
                          value={formData.travelers}
                          onChange={handleChange}
                          className="form-input-dark !text-lg cursor-pointer [&>option]:bg-royal-blue"
                        >
                          <option value="1">Solo (1)</option>
                          <option value="2">Couple (2)</option>
                          <option value="3-4">Small group (3–4)</option>
                          <option value="5-8">Group (5–8)</option>
                          <option value="8+">Large group (8+)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="month" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Preferred month
                        </label>
                        <input
                          id="month"
                          name="month"
                          type="month"
                          value={formData.month}
                          onChange={handleChange}
                          className="form-input-dark !text-lg"
                        />
                      </div>
                      <div>
                        <label htmlFor="budget" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Budget band
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="form-input-dark !text-lg cursor-pointer [&>option]:bg-royal-blue"
                        >
                          <option>Value</option>
                          <option>Standard</option>
                          <option>Premium</option>
                          <option>Luxury</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                        Notes
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        className="form-input-dark !text-base resize-y min-h-[88px]"
                        placeholder="Cities, pace, must-sees…"
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full mt-2 min-h-[44px]">
                      <Send size={14} />
                      Send via WhatsApp
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-12 text-center">
                  <CheckCircle2 size={36} className="text-metallic-gold mx-auto mb-5" aria-hidden="true" />
                  <h3 className="font-serif text-3xl font-light mb-3">Request ready</h3>
                  <p className="text-white/55 text-sm max-w-sm mx-auto leading-relaxed mb-6">
                    Your brief opened in WhatsApp. Send the message and our concierge will reply with a personal itinerary.
                  </p>
                  <a
                    href="https://wa.me/919601258617"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-light"
                  >
                    Open WhatsApp again
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
