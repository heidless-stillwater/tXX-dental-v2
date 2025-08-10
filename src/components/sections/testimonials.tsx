import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    text: "The best dental experience I've ever had! The staff is incredibly friendly and professional. I felt at ease throughout my entire visit. Highly recommend Dental Dynamics!",
  },
  {
    name: 'Michael B.',
    avatar: 'MB',
    text: "I was nervous about getting an implant, but the team at Dental Dynamics made the process seamless and pain-free. My new tooth looks and feels fantastic.",
  },
  {
    name: 'Jessica P.',
    avatar: 'JP',
    text: 'A fantastic clinic for the whole family. They are wonderful with my kids, making dental check-ups something they actually look forward to. The facility is modern and clean.',
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-800">What Our Patients Say</h2>
          <p className="mt-2 font-body text-lg text-gray-600 max-w-2xl mx-auto">
            We are proud to have created so many happy smiles.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col justify-between shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="font-body text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              </CardContent>
              <div className="flex items-center p-6 pt-0">
                <Avatar>
                  <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div className="ml-4">
                  <p className="font-headline font-semibold text-gray-800">{testimonial.name}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
