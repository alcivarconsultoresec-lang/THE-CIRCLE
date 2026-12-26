import type { ReactNode } from 'react';

type SplashVariant = 'community' | 'discovery' | 'editorial' | 'partners' | 'messages' | 'profile';
type Props = {
  variant: SplashVariant;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  action?: ReactNode;
  compact?: boolean;
};

const images: Record<SplashVariant, string> = {
  community: '/assets/splash/splash-comunidad.webp',
  discovery: '/assets/splash/splash-partners.webp',
  editorial: '/assets/splash/splash-cine-debate.webp',
  partners: '/assets/splash/splash-partners.webp',
  messages: '/assets/splash/splash-comunidad.webp',
  profile: '/assets/splash/splash-exploracion.webp'
};

export function LivingSplash({ variant, eyebrow, title, highlight, description, action, compact = false }: Props) {
  return (
    <section className={`tc-living-splash tc-living-splash--${variant}${compact ? ' tc-living-splash--compact' : ''}`} aria-label={`${eyebrow}: ${title} ${highlight}`}>
      <img className="tc-living-splash__image" src={images[variant]} alt="" aria-hidden="true" fetchPriority={variant === 'community' ? 'high' : 'auto'} onError={event => { event.currentTarget.style.opacity = '0'; }} />
      <div className="tc-living-splash__veil" aria-hidden="true" />
      <div className="tc-living-splash__copy">
        <span className="tc-living-splash__eyebrow">{eyebrow}</span>
        <h1>{title}<br /><em>{highlight}</em></h1>
        <p>{description}</p>
        {action && <div className="tc-living-splash__action">{action}</div>}
      </div>
      <span className="tc-living-splash__index" aria-hidden="true">THE CIRCLE <i /> SANTIAGO · +18</span>
    </section>
  );
}
