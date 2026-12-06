import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Car, Truck, Package, Layers, Link2, ImageIcon } from "lucide-react";
import { SEO } from "@/components/seo";
import { getEnabledServices } from "@/data/services";
import { SITE_IMAGES } from "@/data/site-config";
import { resolveImageUrl } from "@/lib/image-utils";

const iconMap: Record<string, typeof Car> = {
  "automobile-lashing": Car,
  "heavy-equipment-lashing": Truck,
  "wooden-packing": Package,
  "palletization": Layers,
  "bundling-service": Link2,
};

export default function Services() {
  const services = getEnabledServices();
  const heroImageUrl = resolveImageUrl(SITE_IMAGES.servicesHero);

  return (
    <Layout>
      <SEO
        title="Our Services - Lashing & Packing Solutions"
        description="Comprehensive lashing and packing solutions including automobile lashing, heavy equipment lashing, wooden packing, palletization, and bundling services."
      />
      <section className="relative py-20 lg:py-28 bg-[#2D3748]" data-testid="section-services-hero">
        {heroImageUrl && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={heroImageUrl}
              alt="Professional cargo lashing services"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3748] via-[#2D3748]/90 to-[#2D3748]/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" data-testid="text-services-hero-title">
            Our Services
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive lashing and packing solutions for all your cargo needs
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background" data-testid="section-services-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                What We Offer
              </span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Professional Cargo Solutions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From automobiles to heavy machinery, we provide expert lashing and packing
              services tailored to your specific requirements.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.slug] || Package;
              const serviceImageUrl = resolveImageUrl(service.imageUrl);
              return (
                <Link key={service.id} href={`/services/${service.slug}`}>
                  <Card
                    className={`overflow-visible hover-elevate cursor-pointer ${
                      index % 2 === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                    data-testid={`card-service-full-${service.slug}`}
                  >
                    <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                      <div className="relative lg:w-2/5 h-64 lg:h-auto min-h-[16rem] overflow-hidden rounded-t-lg lg:rounded-t-none lg:rounded-l-lg bg-muted">
                        {serviceImageUrl ? (
                          <img
                            src={serviceImageUrl}
                            alt={`${service.title} - Professional cargo securing service`}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex flex-col items-center justify-center gap-2 text-white/60">
                            <ImageIcon className="w-10 h-10" />
                            <span className="text-xs font-medium uppercase tracking-wider">Service Image</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:bg-gradient-to-r" />
                        <div className="absolute bottom-4 left-4 w-14 h-14 bg-primary rounded-lg flex items-center justify-center">
                          <IconComponent className="w-7 h-7 text-primary-foreground" />
                        </div>
                      </div>
                      <CardContent className="lg:w-3/5 p-8 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {service.shortDescription}
                        </p>
                        <span className="inline-flex items-center gap-2 text-primary font-semibold">
                          View Service Details
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
