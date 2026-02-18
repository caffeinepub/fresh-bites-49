import OrderNowButton from '../OrderNowButton';
import { siteConfig } from '../../siteConfig';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/fresh-fruit-hero-bg.dim_1920x1080.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 text-center">
        {/* Logo/Brand */}
        <div className="mb-8 flex justify-center">
          <img 
            src="/assets/generated/fresh-bites-49-wordmark.dim_800x200.png" 
            alt="FRESH BITES 49"
            className="h-16 md:h-20 w-auto drop-shadow-2xl"
          />
        </div>

        {/* Tagline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
          {siteConfig.tagline}
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto mb-10 drop-shadow-md leading-relaxed">
          {siteConfig.description}
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <OrderNowButton size="lg" className="text-lg px-8 py-6 shadow-2xl hover:scale-105 transition-transform" />
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path 
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" 
            fill="oklch(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
