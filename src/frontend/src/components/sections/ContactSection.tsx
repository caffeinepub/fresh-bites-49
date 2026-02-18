import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Instagram } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { siteConfig, getPhoneUrl } from '../../siteConfig';

export default function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            We're here to serve you fresh!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Phone Card */}
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors shadow-lg hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <Phone className="h-6 w-6 text-primary" />
                Call Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a 
                href={getPhoneUrl()}
                className="text-lg md:text-xl font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                {siteConfig.phoneNumber}
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Available for orders and inquiries
              </p>
            </CardContent>
          </Card>

          {/* Instagram Card */}
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors shadow-lg hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <SiInstagram className="h-6 w-6 text-primary" />
                Follow Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a 
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg md:text-xl font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
              >
                @{siteConfig.instagramHandle}
                <Instagram className="h-5 w-5" />
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                See our daily fresh creations
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
