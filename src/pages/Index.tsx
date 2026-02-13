import { FC } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Clock, Award, Heart, LucideIcon } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import heroBg from '@/assets/hero-bg.jpg';

interface Testimonial {
  name: string;
  text: string;
  rating: number;
}

interface StatItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

const testimonials: Testimonial[] = [
  { name: 'Sarah M.', text: 'Absolutely love the service! The facial was heavenly and my skin has never looked better.', rating: 5 },
  { name: 'Jessica L.', text: 'The bridal makeup was flawless. Every detail was perfect for my special day.', rating: 5 },
  { name: 'Amanda K.', text: 'Best hair color I have ever had. The stylists really know what they are doing!', rating: 5 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const Index: FC = () => {
  const services = useAppSelector((state) => state.services.items);
  const featured = services.slice(0, 4);

  const stats: StatItem[] = [
    { icon: Heart, label: 'Happy Clients', value: '2,500+' },
    { icon: Award, label: 'Years Experience', value: '12+' },
    { icon: Star, label: 'Five Star Reviews', value: '800+' },
    { icon: Clock, label: 'Services Offered', value: '25+' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt="Beauty Salon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
          >
            Unveil Your <span className="text-gradient-gold">Inner Glow</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-primary-foreground/90 text-lg md:text-xl mb-8 font-body"
          >
            Premium beauty services crafted with love and expertise. Experience luxury at Glamour Parlour.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full gradient-gold text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Book Appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-primary-foreground/40 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="font-heading text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Our Popular Services
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Discover our most loved treatments designed to pamper and rejuvenate you.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((service, i) => (
              <motion.div
                key={service.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{service.image}</div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xl font-bold text-primary">${service.price}</span>
                  <span className="text-xs text-muted-foreground">{service.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-blush">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{t.text}"</p>
                <div className="font-heading font-semibold text-foreground">{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-rose text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Look Amazing?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Book your appointment today and let our experts transform your look.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full gradient-gold text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Book Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
