import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToInquiry = () => {
    const inquirySection = document.getElementById('inquiry-form');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x800.png"
          alt="Architectural Hardware"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-fade-in">
            Premium Furniture Fittings &{' '}
            <span className="text-primary">Architectural Hardware</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Your trusted dealer for high-quality hardware solutions. From elegant furniture fittings to robust
            architectural hardware, we provide the perfect finishing touches for your projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={scrollToInquiry}
              className="inline-flex items-center justify-center space-x-2 rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all hover:shadow-medium"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="tel:9081025155"
              className="inline-flex items-center justify-center space-x-2 rounded-md border border-input bg-background px-6 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground transition-all"
            >
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

