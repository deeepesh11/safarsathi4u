import React, { useEffect } from 'react';
import { MapPin, ShieldCheck, Heart, Compass } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { PageHero, SectionHeader, Section, CtaBand } from '../components';

const coreValues = [
  {
    icon: MapPin,
    title: 'Local hosts',
    desc: 'Udaipur-born planners who know palace routes, quiet ghats, and which havelis still feel like homes.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear logistics',
    desc: 'Vetted drivers, tracked vehicles, and certified guides — safety treated as part of the itinerary, not an afterthought.',
  },
  {
    icon: Heart,
    title: 'Guest-first pace',
    desc: 'You are hosted, not processed. We adjust days around energy, family needs, and what you actually want to see.',
  },
  {
    icon: Compass,
    title: 'Custom routes',
    desc: 'No fixed templates. Every plan is built around dates, budget, and the kind of Rajasthan you want.',
  },
];

const milestones = [
  { year: '2018', title: 'Started in Udaipur', desc: 'Began with a single jeep and a focus on honest, local-led city and heritage day plans.' },
  { year: '2021', title: 'Heritage stays', desc: 'Grew into curated haveli and boutique hotel partnerships across the Golden Triangle circuit.' },
  { year: '2024', title: 'Guide network', desc: 'Built a trusted circle of historians, drivers, and craftspeople across Mewar and beyond.' },
  { year: '2026', title: 'Global guests', desc: 'Planning paced Rajasthan journeys for travelers from India and abroad — still WhatsApp-first.' },
];

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="overflow-x-hidden bg-ivory">
      <PageHero
        eyebrow="About us"
        title={<>Local hosts for Rajasthan — not a tour desk</>}
        description="SafarSathi4U plans heritage stays, guides, and transfers from Udaipur. Clear itineraries, local pacing, WhatsApp support."
        image="https://images.unsplash.com/photo-1594911425633-149f64c6ed74?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Udaipur Lake Palace across the water"
        size="default"
        align="left"
      />

      {/* Story — copy left, proof + image right on large screens */}
      <Section tone="ivory" size="lg" ariaLabel="Our story">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-right">
            <SectionHeader
              eyebrow="Born in Mewar"
              title={<>Where passion meets <em>inheritance</em></>}
              description="We started because travelers saw the sights but missed the safar — the practical, personal side of Rajasthan that locals take for granted."
              className="!mb-8"
            />
            <div className="space-y-5 text-[15px] text-muted/80 leading-[1.9] max-w-md">
              <p>
                SafarSathi4U grew out of Udaipur&apos;s lanes and lakes. Our work is simple: day-by-day plans, honest inclusions, and hosts who stay reachable from arrival to departure.
              </p>
              <p>
                <em className="not-italic text-royal-blue font-medium">Khamma Ghani</em> is our standard — treat every guest the way we would treat family visiting Mewar for the first time.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-royal-blue/10 pt-8 max-w-sm">
              <div>
                <p className="font-serif text-3xl text-royal-blue font-light tabular-nums">1000+</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted/60 font-semibold mt-2">Travelers hosted</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-royal-blue font-light tabular-nums">2018</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted/60 font-semibold mt-2">Based in Udaipur</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-left">
            <div className="relative">
              <div className="absolute inset-0 border border-metallic-gold/25 translate-x-5 translate-y-5 hidden md:block pointer-events-none" aria-hidden="true" />
              <div className="relative ss-image-wrap shadow-[var(--shadow-soft)]">
                <img
                  src="https://images.unsplash.com/photo-1590766940554-634a7ed41450?w=1000&fit=crop"
                  alt="Heritage architecture in Udaipur"
                  className="w-full aspect-[4/5] md:aspect-[5/4] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="royal" size="lg" ariaLabel="What we stand for">
        <SectionHeader
          light
          align="split"
          eyebrow="How we work"
          title={<>Four principles behind every <em>itinerary</em></>}
          description="Specialization first: Rajasthan heritage travel with local logistics and clear communication."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-metallic-gold/15" data-aos="fade-up">
          {coreValues.map((value) => (
            <div key={value.title} className="bg-royal-blue p-7 md:p-8">
              <value.icon size={22} strokeWidth={1.3} className="text-metallic-gold mb-5" aria-hidden="true" />
              <h3 className="font-serif text-xl text-white font-light mb-3 tracking-tight">{value.title}</h3>
              <p className="text-white/45 text-[13px] leading-[1.8]">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline — year + content columns on md+ */}
      <Section tone="silk" size="lg" ariaLabel="Our timeline">
        <SectionHeader
          align="split"
          eyebrow="Since 2018"
          title={<>How SafarSathi4U <em>grew</em></>}
          description="A short chronicle — from one jeep in Udaipur to circuits across Rajasthan."
        />
        <div className="relative max-w-4xl" data-aos="fade-up">
          <div className="absolute left-[11px] md:left-[7.25rem] top-2 bottom-2 w-px bg-royal-blue/10" aria-hidden="true" />
          <ul className="space-y-10 md:space-y-12">
            {milestones.map((ms) => (
              <li key={ms.year} className="relative grid grid-cols-1 md:grid-cols-[6.5rem_1fr] gap-3 md:gap-10 pl-12 md:pl-0">
                <span className="absolute left-0 md:left-[6.85rem] top-1.5 w-[23px] h-[23px] rounded-full border-2 border-metallic-gold bg-ivory z-10" aria-hidden="true" />
                <p className="font-serif text-2xl text-royal-blue font-light tabular-nums leading-none md:pt-1 md:text-right">
                  {ms.year}
                </p>
                <div className="md:pl-10">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-metallic-gold font-semibold mb-2">{ms.title}</h3>
                  <p className="text-[14px] text-muted/75 leading-[1.85] max-w-md">{ms.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        eyebrow="Plan with us"
        title={<>Start your <em>Mewar itinerary</em></>}
        description="Share dates and interests — we reply on WhatsApp with a clear, personal plan."
        primaryLabel="Get free itinerary"
        image="https://images.unsplash.com/photo-1594911425633-149f64c6ed74?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Udaipur Lake Palace"
      />
    </div>
  );
};

export default About;
