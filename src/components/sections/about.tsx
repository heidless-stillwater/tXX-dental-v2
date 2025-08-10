import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
              Your Brightest Smile, Our Expert Care
            </h1>
            <p className="mt-4 font-body text-lg text-gray-600 max-w-xl">
              At Dental Dynamics, we combine state-of-the-art technology with a gentle, patient-first approach. We're dedicated to providing you and your family with comprehensive dental care that you can trust.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg">
                <a href="#contact">Book an Appointment</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <a href="#services">Our Services</a>
              </Button>
            </div>
          </div>
          <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl">
            <Image 
              src="https://placehold.co/600x400.png"
              alt="Dental professionals in a modern office"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              data-ai-hint="dental office"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
