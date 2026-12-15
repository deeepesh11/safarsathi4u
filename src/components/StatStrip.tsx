import React from 'react';
import AnimatedCounter from './AnimatedCounter';

export interface StatItem {
  end?: number;
  value?: string;
  suffix?: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

interface StatStripProps {
  items: StatItem[];
}

/**
 * Shared stats strip — uses AnimatedCounter as an inline span (component contract).
 */
const StatStrip: React.FC<StatStripProps> = ({ items }) => {
  return (
    <section className="stat-strip" aria-label="Key facts" data-aos="fade-up">
      <div className="container-page grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-metallic-gold/[0.08]">
        {items.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="stat-cell group !py-8 md:!py-11 flex flex-col items-center justify-center min-h-[110px] md:min-h-[128px]"
          >
            {item.icon && (
              <item.icon
                size={18}
                className="text-metallic-gold/50 mx-auto mb-3 group-hover:text-metallic-gold group-hover:scale-110 transition-all duration-500"
                aria-hidden="true"
              />
            )}
            <div className="font-serif text-3xl md:text-[2.5rem] text-white font-light tracking-tighter mb-2 tabular-nums leading-none group-hover:text-metallic-gold transition-colors duration-500">
              {typeof item.end === 'number' ? (
                <AnimatedCounter end={item.end} suffix={item.suffix} />
              ) : (
                <span>
                  {item.value}
                  {item.suffix}
                </span>
              )}
            </div>
            <div className="text-[9px] uppercase tracking-[0.22em] md:tracking-[0.28em] text-white/40 font-sans font-bold group-hover:text-white/60 transition-colors max-w-[11rem] mx-auto leading-snug">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatStrip;
