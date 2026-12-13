import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Map, Hotel, Compass, Phone, Star, Quote,
  ChevronDown, Send, Clock, Shield, CheckCircle, MessageCircle,
  Play, X
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AnimatedCounter, SectionHeader, Section } from '../components';

/* ──────────────────────────────────────────────
   DATA
   ────────────────────────────────────────────── */

const destinations = [
  {
    name: 'Udaipur',
    tag: 'City of Lakes',
    img: 'https://images.unsplash.com/photo-1715405155995-61757307e065?q=80&w=900&auto=format&fit=crop',
    desc: 'Palaces, ghats, and sunset views over Lake Pichola.',
    price: '₹8,999',
    duration: '3D / 2N',
    featured: true,
  },
  {
    name: 'Jaipur',
    tag: 'Pink City',
    img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&h=1000&fit=crop',
    desc: 'Hawa Mahal, Amber Fort, and lively bazaars.',
    price: '₹9,999',
    duration: '3D / 2N',
  },
  {
    name: 'Jaisalmer',
    tag: 'Golden City',
    img: 'https://images.unsplash.com/photo-1713349881676-594b95a5742b?q=80&w=800&auto=format&fit=crop',
    desc: 'Desert dunes, havelis, and starlit camps.',
    price: '₹14,999',
    duration: '4D / 3N',
  },
  {
    name: 'Jodhpur',
    tag: 'Blue City',
    img: 'https://images.unsplash.com/photo-1569096610945-1a094be04c74?q=80&w=800&auto=format&fit=crop',
    desc: 'Mehrangarh Fort and painted blue streets.',
    price: '₹7,999',
    duration: '2D / 1N',
  },
];

const steps = [
  {
    num: '01',
    title: 'Share your plan',
    desc: 'Dates, group size, budget, and the kind of Rajasthan you want — heritage, desert, or mixed.',
  },
  {
    num: '02',
    title: 'Receive a clear itinerary',
    desc: 'We send a day-by-day plan with stays, transfers, and inclusions — usually within a few hours on WhatsApp.',
  },
  {
    num: '03',
    title: 'Travel with local support',
    desc: 'Guides, drivers, and a dedicated concierge stay reachable from arrival to departure.',
  },
];

const pillars = [
  { icon: Map, title: 'Local guides', desc: 'Mewar-born storytellers who know palace routes and quiet corners.' },
  { icon: Hotel, title: 'Heritage stays', desc: 'Handpicked havelis, boutique hotels, and desert camps.' },
  { icon: Compass, title: 'Custom pacing', desc: 'Itineraries built around your energy — not a fixed template.' },
  { icon: Shield, title: 'On-trip support', desc: 'WhatsApp concierge and vetted transport throughout.' },
];

const testimonials = [
  {
    name: 'Arjun Mehta',
    loc: 'Delhi',
    trip: 'Royal Udaipur Escape',
    rating: 5,
    quote: 'The 3-day Udaipur plan was clear from day one — palace visits, Pichola boat ride, and a heritage stay that matched what we discussed on WhatsApp.',
  },
  {
    name: 'Priya Sharma',
    loc: 'Mumbai',
    trip: 'Lake Pichola & City Tour',
    rating: 5,
    quote: 'Our guide explained Mewar history without rushing. Sunset timings and hotel pickups were exactly as promised.',
  },
  {
    name: 'Rahul Verma',
    loc: 'Bengaluru',
    trip: 'Sacred Trails & Forts',
    rating: 5,
    quote: 'Kumbhalgarh and Ranakpur were handled professionally. Transport was clean and entry arrangements were sorted ahead.',
  },
  {
    name: 'Sarah Mitchell',
    loc: 'London, UK',
    trip: 'Heritage Rajasthan Grand',
    rating: 5,
    quote: 'Seven days across Udaipur, Jodhpur, and Jaipur felt well paced. Hotels matched the brief and replies were fast.',
  },
  {
    name: 'David Chen',
    loc: 'Singapore',
    trip: 'Golden Thar Expedition',
    rating: 5,
    quote: 'Desert camp, jeep safari, and cultural show were coordinated smoothly. Clear inclusions made planning easy.',
  },
  {
    name: 'Meera Patel',
    loc: 'Ahmedabad',
    trip: 'Custom Family Itinerary',
    rating: 5,
    quote: 'We needed a slower pace for parents and kids. They adjusted the plan and stayed reachable throughout the trip.',
  },
];

const faqs = [
  {
    q: 'How do I book with SafarSathi4U?',
    a: 'Share your details in the free itinerary form or message us on WhatsApp. We reply with a personalized plan based on dates, destinations, and budget — usually within a few hours.',
  },
  {
    q: 'What do packages typically include?',
    a: 'Most packages include heritage or boutique stays, private AC transport, local guides, breakfast, sightseeing entries, and on-trip support. Flights and personal expenses are usually separate.',
  },
  {
    q: 'Can I customize the itinerary?',
    a: 'Yes. Every journey can be adjusted for pace, interests, hotel category, and group needs. Tell us what matters most and we reshape the plan.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Full refund for cancellations 15+ days before departure, 50% for 7–14 days, and no refund within 7 days. Date changes are often possible without extra charge when planned early.',
  },
  {
    q: 'Is Rajasthan suitable for solo or women travelers?',
    a: 'Yes. We use vetted drivers, tracked vehicles, and can arrange female guides on request, with a helpline available throughout the trip.',
  },
];

/* ──────────────────────────────────────────────
   LOCAL UI PIECES
   ────────────────────────────────────────────── */

const FAQItem: React.FC<{ q: string; a: string; isOpen: boolean; onToggle: () => void }> = ({
  q, a, isOpen, onToggle,
}) => (
  <div className="border-b border-royal-blue/10 last:border-0">
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-start justify-between gap-6 py-5 text-left group"
      aria-expanded={isOpen}
    >
      <span className="font-serif text-lg md:text-xl text-royal-blue group-hover:text-metallic-gold transition-colors leading-snug">
        {q}
      </span>
      <ChevronDown
        size={18}
        className={`text-metallic-gold/70 shrink-0 mt-1 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        aria-hidden="true"
      />
    </button>
    <div className={`overflow-hidden transition-all duration-400 ${isOpen ? 'max-h-48 pb-5' : 'max-h-0'}`}>
      <p className="text-[14px] text-muted/80 leading-[1.85] font-sans max-w-2xl">{a}</p>
    </div>
  </div>
);

/* ──────────────────────────────────────────────
   HOME
   ────────────────────────────────────────────── */

const Home = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [showVideo, setShowVideo] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: 'Udaipur',
    month: '',
    groupSize: '2',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
    const t = setTimeout(() => setHeroLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `New Itinerary Request — SafarSathi4U\n\nName: ${formData.name}\nPhone: ${formData.phone}\nDestination: ${formData.destination}\nTravel Month: ${formData.month}\nGroup Size: ${formData.groupSize} people\n\nSent from safarsathi4u.com`;
    window.open(`https://wa.me/919601258617?text=${encodeURIComponent(message)}`, '_blank');
    setFormSubmitted(true);
  };

  const delay = (ms: number) => ({ transitionDelay: `${ms}ms` });
  const featured = destinations.find((d) => d.featured)!;
  const sideDestinations = destinations.filter((d) => !d.featured);

  return (
    <div className="overflow-x-hidden bg-ivory">

      {/* ═══ 1. HERO — brand + niche + CTA only (research: conversion-first) ═══ */}
      <section className="page-hero page-hero--tall" aria-label="Hero">
        <div className="page-hero-media">
          <img
            src="https://images.unsplash.com/photo-1709620220232-12ecd7ca33a8?q=80&w=1800&auto=format&fit=crop"
            alt="Rajasthan desert landscape at dusk"
            loading="eager"
          />
          <div className="page-hero-overlay" aria-hidden="true" />
        </div>

        <div className="page-hero-content">
          <div className="max-w-3xl">
            <p
              className={`font-serif text-[clamp(2rem,5vw,3.25rem)] text-metallic-gold font-light tracking-[0.03em] mb-5 transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={delay(200)}
            >
              SafarSathi4U
            </p>

            <h1
              className={`font-serif text-[clamp(2.6rem,6.5vw,4.75rem)] font-light leading-[1.05] text-white tracking-[-0.02em] text-balance transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={delay(350)}
            >
              Plan Rajasthan with locals who know the route by heart.
            </h1>

            <p
              className={`mt-7 text-[15px] md:text-base text-white/65 font-sans font-light leading-[1.85] max-w-md border-t border-white/15 pt-7 transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={delay(500)}
            >
              Free custom itineraries for Udaipur, Jaipur, Jaisalmer, and Jodhpur — stays, guides, and transfers handled clearly.
            </p>

            <div
              className={`mt-10 flex flex-wrap items-center gap-4 transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={delay(650)}
            >
              <a href="#get-itinerary" className="btn-primary">
                Get free itinerary
                <ArrowRight size={14} />
              </a>
              <Link to="/packages" className="btn-ghost-light">
                View packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 2. TRUST STRIP ═══ */}
      <section className="bg-royal-blue border-y border-metallic-gold/10" aria-label="Trust signals">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4 divide-x divide-metallic-gold/[0.08]">
          <div className="stat-cell group">
            <div className="font-serif text-3xl md:text-4xl text-white font-light tracking-tighter tabular-nums group-hover:text-metallic-gold transition-colors">
              <AnimatedCounter end={1000} suffix="+" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-sans font-semibold mt-3">
              Travelers hosted
            </div>
          </div>
          <div className="stat-cell group">
            <div className="font-serif text-3xl md:text-4xl text-white font-light tracking-tighter tabular-nums group-hover:text-metallic-gold transition-colors">
              <AnimatedCounter end={21} suffix="+" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-sans font-semibold mt-3">
              Destinations covered
            </div>
          </div>
          <div className="stat-cell group">
            <div className="font-serif text-3xl md:text-4xl text-white font-light tracking-tighter tabular-nums group-hover:text-metallic-gold transition-colors">
              4.9
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-sans font-semibold mt-3">
              Average guest rating
            </div>
          </div>
          <div className="stat-cell group">
            <div className="font-serif text-3xl md:text-4xl text-white font-light tracking-tighter tabular-nums group-hover:text-metallic-gold transition-colors">
              24/7
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-sans font-semibold mt-3">
              Concierge support
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. DESTINATIONS — featured + stack ═══ */}
      <Section tone="ivory" size="lg" ariaLabel="Destinations">
        <SectionHeader
          align="split"
          eyebrow="Destinations"
          title={<>Where your next <em>safar</em> begins</>}
          description="Start with one city or combine a circuit. Prices shown are package starting points per person."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6" data-aos="fade-up">
          {/* Featured */}
          <Link
            to="/packages"
            className="lg:col-span-7 group relative overflow-hidden min-h-[420px] md:min-h-[520px] ss-image-wrap shadow-[var(--shadow-soft)]"
            aria-label={`${featured.name} from ${featured.price}`}
          >
            <img
              src={featured.img}
              alt={`${featured.name}, Rajasthan`}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-blue via-royal-blue/35 to-transparent" />
            <div className="absolute inset-0 p-7 md:p-10 flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <span className="bg-metallic-gold text-royal-blue px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
                  From {featured.price}
                </span>
                <span className="bg-white/10 backdrop-blur-sm border border-white/15 text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Clock size={10} /> {featured.duration}
                </span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-metallic-gold font-semibold mb-2">
                  {featured.tag}
                </p>
                <h3 className="font-serif text-4xl md:text-5xl text-white font-light tracking-tight mb-3">
                  {featured.name}
                </h3>
                <p className="text-white/65 text-sm max-w-md leading-relaxed mb-5">
                  {featured.desc}
                </p>
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-metallic-gold">
                  Explore packages
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>

          {/* Side stack */}
          <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
            {sideDestinations.map((dest, i) => (
              <Link
                key={dest.name}
                to="/packages"
                className="group relative flex-1 min-h-[140px] overflow-hidden ss-image-wrap shadow-[var(--shadow-soft)]"
                data-aos="fade-up"
                data-aos-delay={i * 70}
                aria-label={`${dest.name} from ${dest.price}`}
              >
                <img
                  src={dest.img}
                  alt={`${dest.name}, Rajasthan`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-royal-blue/55 group-hover:bg-royal-blue/65 transition-colors" />
                <div className="relative z-10 h-full p-5 md:p-6 flex flex-col justify-end">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-metallic-gold/90 font-semibold mb-1">
                        {dest.tag}
                      </p>
                      <h3 className="font-serif text-2xl text-white font-light tracking-tight">
                        {dest.name}
                      </h3>
                      <p className="text-white/55 text-[12px] mt-1 hidden sm:block">{dest.desc}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-metallic-gold font-serif text-lg leading-none">{dest.price}</p>
                      <p className="text-white/45 text-[10px] uppercase tracking-wider mt-1">{dest.duration}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-start" data-aos="fade-up">
          <Link to="/packages" className="btn-ghost">
            See all packages <ArrowRight size={13} />
          </Link>
        </div>
      </Section>

      {/* ═══ 4. HOW IT WORKS ═══ */}
      <Section tone="silk" size="lg" ariaLabel="How booking works">
        <SectionHeader
          align="split"
          eyebrow="How it works"
          title={<>Three clear steps to your <em>itinerary</em></>}
          description="No vague quotes. You get a readable plan, transparent inclusions, and a local team on WhatsApp."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10" data-aos="fade-up">
          {steps.map((step) => (
            <div key={step.num} className="relative pt-2">
              <span className="font-serif text-5xl text-metallic-gold/25 font-light leading-none tabular-nums">
                {step.num}
              </span>
              <h3 className="font-serif text-2xl text-royal-blue font-light mt-4 mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-[14px] text-muted/80 leading-[1.85] font-sans max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ═══ 5. WHY US — editorial split ═══ */}
      <Section tone="ivory" size="lg" ariaLabel="Why SafarSathi4U">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5" data-aos="fade-right">
            <SectionHeader
              eyebrow="Why travelers choose us"
              title={<>Local hosts, not a <em>tour desk</em></>}
              description="SafarSathi4U is based in Udaipur. We plan journeys the way we would for visiting family — practical, personal, and rooted in place."
              className="!mb-8"
            />
            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="btn-secondary">
                Our story <ArrowRight size={14} />
              </Link>
              <a
                href="https://wa.me/919601258617"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Phone size={13} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-metallic-gold/15 border border-metallic-gold/10" data-aos="fade-left">
            {pillars.map((item) => (
              <div key={item.title} className="bg-ivory p-7 md:p-8 group hover:bg-white transition-colors duration-300">
                <item.icon size={22} strokeWidth={1.3} className="text-metallic-gold mb-5" aria-hidden="true" />
                <h4 className="font-serif text-xl text-royal-blue font-light mb-2 tracking-tight">
                  {item.title}
                </h4>
                <p className="text-[13px] text-muted/75 leading-[1.8] font-sans">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══ 6. STORY / VIDEO ═══ */}
      <Section tone="royal" ariaLabel="Watch our story" narrow>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4" data-aos="fade-right">
            <SectionHeader
              light
              eyebrow="Our story"
              title={<>See the roads we <em>know best</em></>}
              description="A short look at lakes, forts, and desert routes we plan every week for guests from India and abroad."
              className="!mb-0"
            />
          </div>

          <div className="lg:col-span-8" data-aos="fade-left">
            <div className="relative aspect-video overflow-hidden shadow-[var(--shadow-soft)] group">
              {!showVideo ? (
                <>
                  <img
                    src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop"
                    alt="Palace architecture in Rajasthan"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-royal-blue/45" />
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                    aria-label="Play SafarSathi4U story video"
                  >
                    <span className="w-16 h-16 rounded-full bg-metallic-gold flex items-center justify-center shadow-[var(--shadow-gold)] group-hover:scale-105 transition-transform">
                      <Play size={26} fill="#001A4D" strokeWidth={0} className="ml-0.5" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-white/70 font-semibold">
                      Watch story
                    </span>
                  </button>
                </>
              ) : (
                <>
                  <iframe
                    src="https://www.youtube.com/embed/AUNMxfQ187Y?autoplay=1&rel=0"
                    title="SafarSathi4U story"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/70"
                    aria-label="Close video"
                  >
                    <X size={16} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══ 7. REVIEWS — text only ═══ */}
      <Section tone="silk" size="lg" ariaLabel="Guest reviews">
        <SectionHeader
          align="split"
          eyebrow="Guest reviews"
          title={<>Feedback from completed <em>safars</em></>}
          description="Text reviews linked to real itineraries — no stock photos, just trip details guests cared about."
          action={
            <a href="#get-itinerary" className="btn-primary">
              Plan your trip
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5" data-aos="fade-up">
          {testimonials.map((t) => (
            <article key={`${t.name}-${t.trip}`} className="bg-white border border-royal-blue/[0.06] p-7 flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-metallic-gold">
                  {t.trip}
                </span>
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={11} fill="#D4AF37" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>
              </div>
              <Quote size={20} strokeWidth={1} className="text-metallic-gold/30 mb-3" aria-hidden="true" />
              <p className="text-[14px] text-muted/85 leading-[1.85] font-sans flex-1 mb-6">
                {t.quote}
              </p>
              <footer className="pt-4 border-t border-royal-blue/[0.06]">
                <p className="font-serif text-base text-royal-blue leading-none">{t.name}</p>
                <p className="text-[12px] text-muted/60 mt-1.5">{t.loc}</p>
              </footer>
            </article>
          ))}
        </div>
      </Section>

      {/* ═══ 8. FAQ + FORM ═══ */}
      <Section id="get-itinerary" tone="ivory" size="lg" className="scroll-mt-24" ariaLabel="Plan and FAQ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Form first on mobile for conversion; FAQ beside on desktop */}
          <div className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-right">
            <SectionHeader
              eyebrow="Common questions"
              title={<>Before you <em>message us</em></>}
              className="!mb-8"
            />
            <div className="border-t border-royal-blue/10">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={faq.q}
                  q={faq.q}
                  a={faq.a}
                  isOpen={openFAQ === i}
                  onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
                />
              ))}
            </div>
            <a
              href="https://wa.me/919601258617?text=Hi!%20I%20have%20a%20question%20about%20SafarSathi4U."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-8"
            >
              <MessageCircle size={14} /> Ask on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-left">
            <div className="bg-royal-blue text-white p-8 md:p-10 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-70" />

              {!formSubmitted ? (
                <>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-metallic-gold/80 font-semibold mb-3">
                    Free itinerary
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-3">
                    Tell us where you want to go
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-md">
                    We reply on WhatsApp with a day-by-day plan, stay options, and a clear cost outline.
                  </p>

                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="form-name" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                        Name *
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input-dark !text-lg"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="form-phone" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                        WhatsApp number *
                      </label>
                      <div className="flex items-end gap-3">
                        <span className="text-white/35 text-sm border-b-2 border-white/15 py-4 px-2">+91</span>
                        <input
                          id="form-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="form-input-dark !text-lg flex-1"
                          placeholder="9601258617"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="form-destination" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Destination
                        </label>
                        <select
                          id="form-destination"
                          value={formData.destination}
                          onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                          className="form-input-dark !text-lg cursor-pointer [&>option]:bg-royal-blue"
                        >
                          <option>Udaipur</option>
                          <option>Jaipur</option>
                          <option>Jaisalmer</option>
                          <option>Jodhpur</option>
                          <option>Golden Triangle</option>
                          <option>Full Rajasthan</option>
                          <option>Custom / Not Sure</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="form-group" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                          Group size
                        </label>
                        <select
                          id="form-group"
                          value={formData.groupSize}
                          onChange={(e) => setFormData({ ...formData, groupSize: e.target.value })}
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

                    <div>
                      <label htmlFor="form-month" className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold mb-2 block">
                        Preferred month
                      </label>
                      <input
                        id="form-month"
                        type="month"
                        value={formData.month}
                        onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                        className="form-input-dark !text-lg"
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full mt-4">
                      <Send size={14} />
                      Send via WhatsApp
                    </button>

                    <p className="text-[11px] text-white/35 text-center flex items-center justify-center gap-1.5 pt-1">
                      <Shield size={11} aria-hidden="true" />
                      No spam. Used only to send your itinerary.
                    </p>
                  </form>
                </>
              ) : (
                <div className="py-10 text-center">
                  <CheckCircle size={36} className="text-metallic-gold mx-auto mb-5" />
                  <h3 className="font-serif text-3xl font-light mb-3">Request sent</h3>
                  <p className="text-white/55 text-sm max-w-sm mx-auto leading-relaxed mb-6">
                    Your details opened in WhatsApp. Our concierge will reply with a personal itinerary shortly.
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

export default Home;
