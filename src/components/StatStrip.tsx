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
    <section className="stat-strip" data-aos="fade-up">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-metallic-gold/[0.08]">
        {items.map((item, i) => (
          <div key={i} className="stat-cell group">
            {item.icon && (
              <item.icon
                size={18}
                className="text-metallic-gold/50 mx-auto mb-4 group-hover:text-metallic-gold group-hover:scale-110 transition-all duration-500"
              />
            )}
            <div className="font-serif text-3xl md:text-4xl text-white font-light tracking-tighter mb-2 group-hover:text-metallic-gold transition-colors duration-500">
              {typeof item.end === 'number' ? (
                <AnimatedCounter end={item.end} suffix={item.suffix} />
              ) : (
                <span>
                  {item.value}
                  {item.suffix}
                </span>
              )}
            </div>
            <div className="text-[9px] uppercase tracking-[0.28em] text-white/40 font-sans font-bold group-hover:text-white/60 transition-colors">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatStrip;
