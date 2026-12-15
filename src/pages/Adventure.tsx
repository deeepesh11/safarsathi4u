import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass, Mountain, ArrowRight, Zap, Shield,
  MapPin, Clock, Users, Star, CheckCircle, Sun, Flame,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { PageHero, SectionHeader, Section, StatStrip, CtaBand } from '../components';

const intensityClass: Record<string, string> = {
  Low: 'intensity-low',
  Medium: 'intensity-medium',
  High: 'intensity-high',
  Extreme: 'intensity-extreme',
};

const adventures = [
  {
    title: 'Thar Desert Safari',
    intensity: 'Medium',
    duration: '6 Hours',
    price: '₹2,499',
    rating: 4.9,
    groupSize: '2-12',
    desc: 'Camel or 4x4 across the dunes, then dinner under the stars at a desert camp with folk music.',
    highlights: ['Camel & jeep', 'Sunset dinner', 'Folk show'],
    img: 'https://images.unsplash.com/photo-1607922276202-5007ffe552ca?w=1200&q=85',
    location: 'Jaisalmer',
  },
  {
    title: 'Aravalli Trekking',
    intensity: 'High',
    duration: '5 Hours',
    price: '₹1,999',
    rating: 4.8,
    groupSize: '4-8',
    desc: 'Guided hikes through the Aravallis — hidden temples, village paths, and valley views.',
    highlights: ['Temple trails', 'Village visits', 'Valley views'],
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85',
    location: 'Udaipur',
  },
  {
    title: 'Kumbhalgarh Zipline',
    intensity: 'Extreme',
    duration: '2 Hours',
    price: '₹3,499',
    rating: 4.9,
    groupSize: '1-6',
    desc: 'Multi-line zipline course with views over the forests around Kumbhalgarh Fort.',
    highlights: ['Fort views', 'Multi-line', 'Pro gear'],
    img: 'https://images.unsplash.com/photo-1526481280693-3bfa75618077?w=1200&q=85',
    location: 'Kumbhalgarh',
  },
  {
    title: 'Rural Photography',
    intensity: 'Low',
    duration: '4 Hours',
    price: '₹1,499',
    rating: 5.0,
    groupSize: '2-6',
    desc: 'Guided village photography walks for color, portraits, and everyday Rajasthan scenes.',
    highlights: ['Mentor-led', 'Village access', 'Portraits'],
    img: 'https://images.unsplash.com/photo-1681731030636-8f09daaa2bf3?w=1200&q=85',
    location: 'Various',
  },
  {
    title: 'Lake Pichola Kayaking',
    intensity: 'Medium',
    duration: '3 Hours',
    price: '₹1,799',
    rating: 4.7,
    groupSize: '2-8',
    desc: 'Dawn paddle past the Lake Palace and heritage ghats — calm water, strong views.',
    highlights: ['Sunrise', 'Palace views', 'Ghat route'],
    img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=85',
    location: 'Udaipur',
  },
  {
    title: 'Jungle Safari – Sajjangarh',
    intensity: 'Medium',
    duration: '4 Hours',
    price: '₹2,199',
    rating: 4.8,
    groupSize: '2-10',
    desc: 'Open jeep safari in Sajjangarh Wildlife Sanctuary with Monsoon Palace sunset timing.',
    highlights: ['Wildlife', 'Monsoon Palace', 'Birding'],
    img: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=1200&q=85',
    location: 'Udaipur',
  },
];

const safetyFeatures = [
  { icon: Shield, title: 'Certified guides', desc: 'Adventure-certified leaders with first-aid training on every outing.' },
  { icon: Compass, title: 'Checked gear', desc: 'Harnesses, helmets, and vehicles inspected before each session.' },
  { icon: MapPin, title: 'Tracked routes', desc: 'Remote trips stay on known trails with ground support on call.' },
  { icon: Users, title: 'Group limits', desc: 'Smaller groups so guides can watch pace and safety closely.' },
];

const Adventure = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  const filters = [
    { id: 'All', icon: Compass },
    { id: 'Low', icon: Sun },
    { id: 'Medium', icon: Flame },
    { id: 'High', icon: Mountain },
    { id: 'Extreme', icon: Zap },
  ];

  const filtered =
    activeFilter === 'All'
      ? adventures
      : adventures.filter((a) => a.intensity === activeFilter);

  return (
    <div className="bg-ivory overflow-x-hidden">
      <PageHero
        eyebrow="Adventure"
        title={<>Deserts, hills, and lakes beyond the palace walls</>}
        description="Add desert safaris, treks, kayaking, or zipline days to a Rajasthan itinerary — with clear intensity and safety standards."
        image="https://images.unsplash.com/photo-1607922276202-5007ffe552ca?w=1920&q=90"
        imageAlt="Thar Desert dunes at sunset"
        actions={
          <>
            <a href="#experiences" className="btn-primary">
              Browse activities <ArrowRight size={14} />
            </a>
            <Link to="/contact" className="btn-ghost-light">
              Custom adventure
            </Link>
          </>
        }
      />

      <StatStrip
        items={[
          { end: 6, suffix: '', label: 'Adventure options' },
          { end: 21, suffix: '+', label: 'Routes scouted' },
          { value: '4.9', label: 'Average rating' },
          { value: '24/7', label: 'Ground support' },
        ]}
      />

      <Section id="experiences" tone="ivory" size="lg" className="scroll-mt-24" ariaLabel="Adventure experiences">
        <SectionHeader
          align="split"
          eyebrow="Activities"
          title={<>Choose by <em>intensity</em></>}
          description="Filter by effort level. Every outing can be layered onto a heritage package or booked as a day add-on."
        />

        <div
          className="flex flex-wrap gap-2 mb-10 md:mb-12"
          role="tablist"
          aria-label="Intensity filters"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[10px] uppercase tracking-[0.18em] font-bold border transition-colors ${
                activeFilter === f.id
                  ? 'bg-metallic-gold text-royal-blue border-metallic-gold'
                  : 'bg-white border-royal-blue/10 text-muted/70 hover:border-metallic-gold/40'
              }`}
            >
              <f.icon size={11} aria-hidden="true" />
              {f.id}
            </button>
          ))}
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          data-aos="fade-up"
          role="tabpanel"
          aria-live="polite"
        >
          {filtered.map((adv) => (
            <article key={adv.title} className="bg-white border border-royal-blue/[0.06] flex flex-col overflow-hidden">
              <div className="relative h-52 md:h-56 overflow-hidden ss-image-wrap">
                <img src={adv.img} alt={adv.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className={`px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold ${intensityClass[adv.intensity]}`}>
                    {adv.intensity}
                  </span>
                  <span className="px-2.5 py-1 bg-white/10 border border-white/20 text-white text-[9px] uppercase tracking-wider font-bold inline-flex items-center gap-1">
                    <Clock size={10} aria-hidden="true" /> {adv.duration}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-metallic-gold text-[10px] uppercase tracking-[0.18em] font-semibold mb-1 inline-flex items-center gap-1">
                    <MapPin size={10} aria-hidden="true" /> {adv.location}
                  </p>
                  <h3 className="font-serif text-2xl text-white font-light tracking-tight">{adv.title}</h3>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <span className="font-serif text-xl text-metallic-gold">{adv.price}</span>
                  <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-wider text-muted/55 font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} fill="#D4AF37" strokeWidth={0} aria-hidden="true" />
                      <span className="sr-only">Rating </span>
                      {adv.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users size={11} aria-hidden="true" /> {adv.groupSize}
                    </span>
                  </span>
                </div>
                <p className="text-[13px] text-muted/75 leading-[1.8] mb-5 flex-1">{adv.desc}</p>
                <ul className="flex flex-wrap gap-2 mb-6">
                  {adv.highlights.map((h) => (
                    <li key={h} className="text-[9px] uppercase tracking-wider font-bold text-royal-blue/55 bg-royal-blue/[0.04] px-2 py-1 inline-flex items-center gap-1">
                      <CheckCircle size={8} className="text-metallic-gold" aria-hidden="true" /> {h}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-ghost w-full min-h-[44px]">
                  Reserve <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-serif text-xl text-royal-blue mb-3">No activities in this filter</p>
            <button type="button" onClick={() => setActiveFilter('All')} className="btn-ghost min-h-[44px]">
              Show all
            </button>
          </div>
        )}
      </Section>

      <Section tone="royal" size="lg" ariaLabel="Safety standards">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              light
              eyebrow="Safety"
              title={<>Standards before the <em>thrill</em></>}
              description="Adventure days stay fun when gear, group size, and ground support are sorted first."
              className="!mb-0"
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8" data-aos="fade-up">
            {safetyFeatures.map((item) => (
              <div key={item.title} className="flex gap-4">
                <item.icon size={20} strokeWidth={1.3} className="text-metallic-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg text-white font-light mb-1.5">{item.title}</h3>
                  <p className="text-white/40 text-[13px] leading-[1.8]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="silk" size="default" ariaLabel="How adventure booking works">
        <SectionHeader
          align="split"
          eyebrow="Process"
          title={<>Three steps to book an <em>activity</em></>}
          description="Same WhatsApp flow as our packages — clear timing, gear notes, and pickup details."
        />
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-royal-blue/10 pt-10" data-aos="fade-up">
          {[
            { num: '01', title: 'Pick an activity', desc: 'Choose intensity and location — or ask us to match one to your itinerary.' },
            { num: '02', title: 'Confirm details', desc: 'We lock timing, group size, gear, and pickup with transparent pricing.' },
            { num: '03', title: 'Show up ready', desc: 'Guides and equipment are waiting; your concierge stays reachable the whole day.' },
          ].map((step) => (
            <li key={step.num}>
              <span className="font-serif text-4xl text-metallic-gold/30 font-light tabular-nums">{step.num}</span>
              <h3 className="font-serif text-xl text-royal-blue font-light mt-3 mb-2">{step.title}</h3>
              <p className="text-[14px] text-muted/75 leading-[1.85] max-w-xs">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title={<>Add adventure to your <em>safar</em></>}
        description="Tell us dates and energy level — we suggest activities that fit your route."
        primaryLabel="Plan adventure day"
        secondaryLabel="View packages"
        secondaryTo="/packages"
        image="https://images.unsplash.com/photo-1607922276202-5007ffe552ca?w=1920&q=80"
        imageAlt="Desert landscape"
      />
    </div>
  );
};

export default Adventure;
