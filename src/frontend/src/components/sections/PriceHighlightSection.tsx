import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../../siteConfig';

export default function PriceHighlightSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-background to-accent/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <Badge variant="secondary" className="px-4 py-2 text-base">
              <Sparkles className="mr-2 h-4 w-4" />
              Special Offer
            </Badge>
          </div>

          {/* Price Highlight */}
          <div className="bg-card border-4 border-primary rounded-3xl p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-primary mb-4 tracking-tight">
              Only {siteConfig.price}
            </h2>
            <p className="text-2xl md:text-3xl font-semibold text-foreground">
              per Box
            </p>
          </div>

          {/* Supporting Text */}
          <p className="mt-8 text-lg md:text-xl text-muted-foreground">
            Premium quality at an unbeatable price
          </p>
        </div>
      </div>
    </section>
  );
}
