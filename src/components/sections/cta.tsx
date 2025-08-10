import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready for a Healthier Smile?</h2>
        <p className="mt-4 font-body text-lg max-w-3xl mx-auto opacity-90">
          Don't wait to get the dental care you deserve. Our friendly team is ready to help you on your journey to perfect oral health. Schedule your appointment today!
        </p>
        <div className="mt-8">
          <Button asChild size="lg" variant="secondary" className="text-lg font-bold">
            <a href="#contact">Book Now</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
