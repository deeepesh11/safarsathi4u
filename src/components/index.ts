/**
 * Shared UI system for SafarSathi4U pages.
 *
 * Figma-style page recipe (conversion-first travel):
 *   PageHero (brand + niche + CTA) →
 *   StatStrip (optional, AFTER hero only) →
 *   Section pathways (destinations / offers / process) →
 *   Proof → CtaBand
 *
 * Hero budget: brand, one headline, one support line, CTA group, one image.
 * One job per section. Prefer these primitives over one-off layout markup.
 */
export { default as PageHero } from './PageHero';
export { default as SectionHeader } from './SectionHeader';
export { default as Section } from './Section';
export { default as StatStrip } from './StatStrip';
export { default as CtaBand } from './CtaBand';
export { default as Container } from './Container';
export { default as AnimatedCounter } from './AnimatedCounter';
export { default as Navbar } from './Navbar';
export { default as Footer } from './Footer';
export { default as Layout } from './Layout';
