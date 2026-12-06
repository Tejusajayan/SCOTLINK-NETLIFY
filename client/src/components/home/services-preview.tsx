import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { ArrowRight, Car, Package, Layers, ImageIcon } from "lucide-react";
import { getEnabledServices, type StaticService } from "@/data/services";
import { resolveImageUrl } from "@/lib/image-utils";

const iconMap: Record<string, typeof Car> = {
  "automobile-lashing": Car,
  "wooden-box-packing": Package,
  "partition-in-container": Package,
  "palletization": Layers,
};

function ServicePreviewCard({ service }: { service: StaticService }) {
  const IconComponent = iconMap[service.slug] || Package;
  const imageUrl = resolveImageUrl(service.imageUrl);

  return (
    <Link href={`/services/${service.slug}`}>
      <Card className="group overflow-visible h-full hover-elevate cursor-pointer" data-testid={`card-service-${service.slug}`}>
        <div className="relative h-48 overflow-hidden rounded-t-lg bg-muted">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${service.title} - Professional cargo securing service`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex flex-col items-center justify-center gap-2 text-white/60">
              <ImageIcon className="w-8 h-8" />
              <span className="text-xs font-medium uppercase tracking-wider">Service Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {service.shortDescription}
          </p>
          <span className="inline-flex items-center gap-1 text-primary font-medium text-sm">
            Learn More
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ServicesPreview() {
  const services = getEnabledServices();

  return (
    <section className="py-16 lg:py-24 bg-background" data-testid="section-services-preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Our Professional Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a comprehensive range of lashing and packing services to ensure
            your cargo reaches its destination safely and securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service) => (
            <ServicePreviewCard key={service.id} service={service} />
          ))}
        </div>

        {services.length > 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {services.slice(3, 5).map((service) => (
              <ServicePreviewCard key={service.id} service={service} />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link href="/services">
            <Button variant="outline" size="lg" className="gap-2" data-testid="button-view-all-services">
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
