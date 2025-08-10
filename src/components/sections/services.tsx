import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Sparkles, Bone, Smile } from 'lucide-react';

const services = [
  {
    icon: <CheckCircle className="h-10 w-10 text-primary" />,
    title: 'General Check-ups',
    description: 'Routine check-ups and cleanings to maintain your oral health.',
  },
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with teeth whitening, veneers, and more.',
  },
  {
    icon: <Bone className="h-10 w-10 text-primary" />,
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth that look and feel natural.',
  },
  {
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: 'Orthodontics',
    description: 'Straighten your teeth and improve your bite with our treatments.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="mt-2 font-body text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of dental services to meet all your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
              <CardHeader>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <CardTitle className="font-headline text-xl font-bold mb-2">{service.title}</CardTitle>
                <p className="font-body text-gray-600 flex-grow">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
