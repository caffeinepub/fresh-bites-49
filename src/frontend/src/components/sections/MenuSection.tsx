import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Apple } from 'lucide-react';
import OrderNowButton from '../OrderNowButton';
import { siteConfig } from '../../siteConfig';

export default function MenuSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Menu
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple, fresh, and delicious
          </p>
        </div>

        {/* Menu Item */}
        <div className="max-w-2xl mx-auto">
          <Card className="border-2 border-primary/20 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-primary/20">
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <Apple className="h-8 w-8 text-primary" />
                  Single Fruit Salad Box
                </CardTitle>
                <span className="text-3xl md:text-4xl font-extrabold text-primary">
                  {siteConfig.price}
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Features List */}
              <ul className="space-y-3 mb-6">
                {[
                  'Fresh seasonal fruits',
                  'Prepared daily with hygiene',
                  'High-quality ingredients',
                  'Perfect portion size',
                  'Ready to eat'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-base md:text-lg">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Order Button */}
              <div className="pt-4">
                <OrderNowButton className="w-full" size="lg" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
