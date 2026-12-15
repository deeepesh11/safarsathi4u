import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight, Check, Heart, ShieldCheck } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { PageHero, SectionHeader, StatStrip, Section, CtaBand } from '../components';

const packages = [
  {
    title: 'Royal Udaipur Escape',
    days: '3 Days / 2 Nights',
    price: '₹12,499',
    img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80',
    description: 'City of Lakes intro: private palace visits, Lake Pichola sunset boat, and a heritage stay with clear inclusions.',
    inclusions: ['Private boat ride', 'Heritage stay', 'Palace entry'],
    category: 'Best seller',
    featured: true,
  },
  {
    title: 'Golden Thar Expedition',
    days: '4 Days / 3 Nights',
    price: '₹18,999',
    img: 'https://images.unsplash.com/photo-1607922276202-5007ffe552ca?w=1200&q=80',
    description: 'Jaisalmer dunes, jeep safari, and a night under the stars in a desert camp — paced for couples and small groups.',
    inclusions: ['Luxury tents', 'Jeep safari', 'Cultural show'],
    category: 'Adventure',
  },
  {
    title: 'Heritage Rajasthan Grand',
    days: '7 Days / 6 Nights',
    price: '₹42,000',
    img: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=1200&q=80',
    description: 'Udaipur, Jodhpur, and Jaipur in one circuit — stays, transfers, and guides coordinated end to end.',
    inclusions: ['3 major cities', 'Private transfers', 'Local guides'],
    category: 'Circuit',
  },
  {
    title: 'Sacred Trails & Forts',
    days: '5 Days / 4 Nights',
    price: '₹22,500',
    img: 'https://images.unsplash.com/photo-1526481280693-3bfa75618077?w=1200&q=80',
    description: 'Nathdwara, Kumbhalgarh, and Ranakpur — temples, the great wall fort, and marble sanctuaries with a steady pace.',
    inclusions: ['Temple visits', 'Fort trek', 'Local chauffeur'],
    category: 'Heritage',
  },
];

const Packages = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80 });
    window.scrollTo(0, 0);
  }, []);

  const featured = packages.find((p) => p.featured)!;
  const rest = packages.filter((p) => !p.featured);

  return (
    <div className="bg-ivory overflow-x-hidden">
      <PageHero
        eyebrow="Tour packages"
        title={<>Hand-picked Rajasthan <em className="italic text-metallic-gold not-italic font-normal">safars</em></>}
        description="Starting prices per person. Every package can be reshaped for dates, hotel category, and group size."
        image="https://images.unsplash.com/photo-1712775206368-a580c8441093?w=1600&q=95"
        imageAlt="Mehrangarh Fort, Jodhpur"
        actions={
          <>
            <a href="#packages" className="btn-primary">
              Browse packages <ArrowRight size={14} />
            </a>
            <Link to="/contact" className="btn-ghost-light">
              Custom itinerary
            </Link>
          </>
        }
      />

      <StatStrip
        items={[
          { end: 4, suffix: '', label: 'Signature circuits' },
          { end: 21, suffix: '+', label: 'Destinations covered' },
          { end: 1000, suffix: '+', label: 'Nights planned' },
          { value: '100%', label: 'Customizable' },
        ]}
      />

      <Section id="packages" tone="ivory" size="lg" className="scroll-mt-24" ariaLabel="Tour packages">
        <SectionHeader
          align="split"
          eyebrow="The selection"
          title={<>Signature <em>itineraries</em></>}
          description="Weekend escapes to full circuits. Pick a base plan — we adjust inclusions before you book."
        />

        {/* Featured package — full-width editorial */}
        <article
          className="group grid grid-cols-1 lg:grid-cols-12 border border-metallic-gold/10 bg-white mb-6 md:mb-8 overflow-hidden"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 relative min-h-[280px] md:min-h-[360px] ss-image-wrap">
            <img src={featured.img} alt={featured.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/80 via-royal-blue/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-royal-blue/10" />
            <div className="absolute top-5 left-5 flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-metallic-gold text-royal-blue text-[9px] uppercase tracking-widest font-bold">
                {featured.category}
              </span>
              <span className="px-3 py-1.5 bg-white/10 border border-white/20 text-white text-[9px] uppercase tracking-widest font-semibold inline-flex items-center gap-1.5">
                <Clock size={10} aria-hidden="true" /> {featured.days}
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center">
            <h3 className="font-serif text-3xl md:text-4xl tracking-tight mb-3 font-light text-royal-blue">
              {featured.title}
            </h3>
            <p className="text-metallic-gold font-serif text-2xl mb-5">
              {featured.price}
              <span className="text-[11px] text-muted/50 ml-2 font-sans uppercase tracking-wider">/ person</span>
            </p>
            <p className="text-muted/80 text-sm leading-[1.85] mb-6 font-sans">{featured.description}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
              {featured.inclusions.map((inc) => (
                <li key={inc} className="flex items-center gap-2 text-royal-blue/60 text-[10px] uppercase tracking-widest font-bold">
                  <Check size={12} className="text-metallic-gold" aria-hidden="true" /> {inc}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary w-full sm:w-auto self-start">
              Request this plan <ArrowRight size={14} />
            </Link>
          </div>
        </article>

        {/* Remaining packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-metallic-gold/10 border border-metallic-gold/10" data-aos="fade-up">
          {rest.map((pkg) => (
            <article key={pkg.title} className="group flex flex-col bg-white">
              <div className="relative h-[220px] md:h-[240px] overflow-hidden ss-image-wrap">
                <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/85 via-royal-blue/20 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-metallic-gold text-royal-blue text-[9px] uppercase tracking-widest font-bold">
                    {pkg.category}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[9px] uppercase tracking-widest text-white/60 mb-1 inline-flex items-center gap-1.5">
                    <Clock size={10} aria-hidden="true" /> {pkg.days}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl tracking-tight font-light">{pkg.title}</h3>
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-1">
                <p className="text-metallic-gold font-serif text-xl mb-3">
                  {pkg.price}
                  <span className="text-[10px] text-muted/50 ml-2 font-sans uppercase tracking-wider">/ person</span>
                </p>
                <p className="text-muted/80 text-sm leading-[1.85] mb-5 font-sans flex-1">{pkg.description}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-1.5 text-royal-blue/60 text-[10px] uppercase tracking-widest font-bold">
                      <Check size={11} className="text-metallic-gold" aria-hidden="true" /> {inc}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary w-full">
                  Request this plan <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Custom — one job */}
      <Section tone="silk" size="lg" ariaLabel="Custom itineraries">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-right">
            <SectionHeader
              eyebrow="Need something else?"
              title={<>Build a <em>custom</em> route</>}
              description="Anniversary trips, family pacing, solo travel, or a multi-city circuit — tell us the constraints and we draft the plan."
              className="!mb-8"
            />
            <ul className="space-y-4 mb-10">
              {[
                { icon: Heart, text: 'Honeymoons & anniversaries' },
                { icon: Users, text: 'Private family gatherings' },
                { icon: ShieldCheck, text: 'Solo & women travelers supported' },
              ].map((item) => (
                <li key={item.text} className="flex items-center gap-3 text-royal-blue text-sm font-sans min-h-[44px]">
                  <item.icon size={16} className="text-metallic-gold shrink-0" aria-hidden="true" />
                  {item.text}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary">
              Design your safar <ArrowRight size={14} />
            </Link>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-left">
            <div className="relative ss-image-wrap shadow-[var(--shadow-soft)]">
              <img
                src="https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=1000&q=80"
                alt="Custom Rajasthan journey"
                className="w-full aspect-[16/10] md:aspect-[5/3] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-royal-blue/10 pt-12" data-aos="fade-up">
          {[
            { title: 'Transparent pricing', desc: 'Clear inclusions before you book — no surprise fees mid-trip.' },
            { title: 'Local coordination', desc: 'Guides, drivers, and stays managed from Udaipur with on-ground partners.' },
            { title: '24/7 support', desc: 'A dedicated WhatsApp concierge from arrival to departure.' },
          ].map((item) => (
            <div key={item.title}>
              <h4 className="font-serif text-lg text-royal-blue mb-2 tracking-tight">{item.title}</h4>
              <p className="text-muted/70 text-sm leading-[1.8] font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title={<>Get a free day-by-day <em>plan</em></>}
        description="Share dates and destinations — we reply with stays, transfers, and a clear cost outline."
        primaryLabel="Contact concierge"
        image="https://images.unsplash.com/photo-1712775206368-a580c8441093?w=1920&q=80"
        imageAlt="Mehrangarh Fort at dusk"
      />
    </div>
  );
};

export default Packages;
