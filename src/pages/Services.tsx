import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Map, Car, Hotel, Users, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { PageHero, SectionHeader, StatStrip, Section, CtaBand } from '../components';

const mainServices = [
  {
    title: 'Private guided tours',
    icon: Map,
    tagline: 'Local storytellers',
    desc: 'Mewar-born guides who explain forts and palaces without rushing — including quieter corners most day tours skip.',
    img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=85',
    highlights: ['Authentic Mewari context', 'Hidden gem access', 'Pace you control'],
  },
  {
    title: 'Luxury transport',
    icon: Car,
    tagline: 'Comfortable transfers',
    desc: 'AC sedans, vintage jeeps, and coaches with professional chauffeurs — city hops, airport runs, and desert routes.',
    img: 'https://images.unsplash.com/photo-1677787798983-32af28bc6b22?w=1200&q=85',
    highlights: ['Vetted chauffeurs', 'Clean AC vehicles', 'Airport & hotel pickups'],
  },
  {
    title: 'Heritage stays',
    icon: Hotel,
    tagline: 'Handpicked rooms',
    desc: 'Boutique havelis and heritage hotels that keep Mewar character while staying practical for modern travelers.',
    img: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?w=1200&q=85',
    highlights: ['Lake-view options', 'Local cuisine', 'Heritage architecture'],
  },
];

const secondaryServices = [
  {
    title: 'Events & gatherings',
    icon: Users,
    desc: 'Destination dinners, small weddings, and corporate retreats in venues we know firsthand.',
  },
  {
    title: 'Adventure add-ons',
    icon: Compass,
    desc: 'Desert safaris, Aravalli treks, kayaking, and zipline days layered onto a heritage base plan.',
  },
  {
    title: 'On-trip safety',
    icon: ShieldCheck,
    desc: 'Tracked vehicles, verified drivers, and 24/7 WhatsApp assistance while you are traveling.',
  },
];

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-ivory overflow-x-hidden">
      <PageHero
        eyebrow="Services"
        title={<>Guides, stays, and transfers — handled locally</>}
        description="From arrival to departure: private tours, heritage hotels, and vetted transport with clear inclusions."
        image="https://images.unsplash.com/photo-1715405155707-adfad05f5543?w=1920&q=85"
        imageAlt="Udaipur lake and palace view"
        actions={
          <>
            <Link to="/contact" className="btn-primary">
              Ask about services <ArrowRight size={14} />
            </Link>
            <Link to="/packages" className="btn-ghost-light">
              See packages
            </Link>
          </>
        }
      />

      <StatStrip
        items={[
          { end: 1000, suffix: '+', label: 'Travelers hosted' },
          { end: 21, suffix: '+', label: 'Destinations covered' },
          { value: '4.9', label: 'Average guest rating' },
          { value: '24/7', label: 'Concierge support' },
        ]}
      />

      <Section tone="ivory" size="lg" ariaLabel="Core services">
        <SectionHeader
          align="split"
          eyebrow="What we manage"
          title={<>Three pillars of every <em>safar</em></>}
          description="Most inquiries need the same foundation: a guide who knows the place, a stay that fits the trip, and reliable transport."
        />

        {/* Jump links for long page — layout only */}
        <nav
          className="hidden lg:flex flex-wrap gap-3 mb-14 border-b border-royal-blue/10 pb-6"
          aria-label="Service sections"
        >
          {mainServices.map((service) => (
            <a
              key={service.title}
              href={`#service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="btn-ghost !px-4 !py-2.5 !text-[9px]"
            >
              {service.title}
            </a>
          ))}
        </nav>

        <div className="space-y-16 md:space-y-20 lg:space-y-24">
          {mainServices.map((service, i) => (
            <div
              key={service.title}
              id={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              className={`scroll-mt-28 flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-14 items-center`}
            >
              <div className="w-full lg:w-1/2" data-aos={i % 2 === 1 ? 'fade-left' : 'fade-right'}>
                <div className="relative aspect-[4/3] overflow-hidden ss-image-wrap shadow-[var(--shadow-soft)]">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-5 left-5 w-12 h-12 bg-royal-blue text-metallic-gold flex items-center justify-center">
                    <service.icon size={22} strokeWidth={1.4} aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2" data-aos={i % 2 === 1 ? 'fade-right' : 'fade-left'}>
                <p className="text-[10px] uppercase tracking-[0.22em] text-metallic-gold font-semibold mb-4">
                  {service.tagline}
                </p>
                <h2 className="section-heading !mb-4">{service.title}</h2>
                <p className="text-muted/80 text-[15px] leading-[1.85] font-sans max-w-xl mb-6">
                  {service.desc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 border-t border-royal-blue/8 pt-6">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-royal-blue/80 text-[13px] font-sans">
                      <CheckCircle2 size={14} className="text-metallic-gold shrink-0 mt-0.5" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary">
                  Inquire <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="silk" size="lg" ariaLabel="Additional services">
        <SectionHeader
          align="split"
          eyebrow="Also available"
          title={<>Add-ons that fit your <em>plan</em></>}
          description="Layer events, adventure days, or extra safety coordination onto a core itinerary."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-0 border-t border-metallic-gold/20" data-aos="fade-up">
          {secondaryServices.map((service) => (
            <div
              key={service.title}
              className="border-b md:border-b-0 md:border-r border-metallic-gold/15 last:border-0 p-8 md:p-10 flex flex-col"
            >
              <service.icon size={22} strokeWidth={1.3} className="text-metallic-gold mb-5" aria-hidden="true" />
              <h3 className="font-serif text-xl text-royal-blue font-light mb-3 tracking-tight">{service.title}</h3>
              <p className="text-muted/70 text-[13px] leading-[1.8] font-sans mb-6 flex-1">{service.desc}</p>
              <Link to="/contact" className="btn-text self-start min-h-[44px]">
                Ask about this <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Plan with us"
        title={<>Tell us what you need <em>handled</em></>}
        description="Share dates and priorities — we reply with a clear plan for guides, stays, and transfers."
        primaryLabel="Contact concierge"
        image="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=85"
        imageAlt="Amer Fort, Jaipur"
      />
    </div>
  );
};

export default Services;
