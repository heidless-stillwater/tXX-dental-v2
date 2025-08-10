import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-white text-gray-600 border-t">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-headline text-lg font-bold text-gray-800 mb-4">About Us</h3>
            <p className="font-body text-sm">
              Dental Dynamics is committed to providing top-tier dental care in a comfortable and modern environment. Our team of experts is dedicated to your oral health and beautiful smile.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-gray-800 mb-4">Contact &amp; Legal</h3>
            <div className="font-body text-sm space-y-2">
              <p>Woodberry Down, London N4 2TG</p>
              <p>Email: <a href="mailto:test@test.com" className="hover:text-primary transition-colors">test@test.com</a></p>
              <p>Phone: <a href="tel:1234567890" className="hover:text-primary transition-colors">1234 567 890</a></p>
              <div className="mt-4 space-y-2">
                <Link href="#" className="block hover:text-primary transition-colors">Privacy Policy</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-gray-800 mb-4">Quick Links</h3>
            <ul className="font-body text-sm space-y-2">
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#ai-tips" className="hover:text-primary transition-colors">AI Pro Tips</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-gray-800 mb-4">Stay Updated</h3>
            <p className="font-body text-sm mb-4">Subscribe to our newsletter for the latest news and tips.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-gray-100" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 font-body mb-4 md:mb-0 text-center md:text-left">&copy; {new Date().getFullYear()} Dental Dynamics. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-primary transition-colors"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-primary transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
