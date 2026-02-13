import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Phone, Mail, MapPin } from 'lucide-react';

const Footer: FC = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="h-5 w-5 text-gold" />
              <span className="font-heading text-lg font-bold">Glamour Parlour</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Where beauty meets elegance. Premium salon services to make you look and feel your best.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {['/', '/services', '/about', '/contact'].map((path) => (
                <Link
                  key={path}
                  to={path}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Services</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <span>Hair Styling</span>
              <span>Facials & Skincare</span>
              <span>Makeup</span>
              <span>Massage & Spa</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@glamourparlour.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Beauty Lane, Suite 100</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-6 text-center text-xs opacity-50">
          © 2026 Glamour Parlour. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
