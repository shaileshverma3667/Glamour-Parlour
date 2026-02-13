import { FC } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Sparkles, LucideIcon } from 'lucide-react';

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface TeamMember {
  name: string;
  role: string;
  emoji: string;
}

const About: FC = () => {
  const features: FeatureItem[] = [
    { icon: Award, title: 'Award Winning', desc: 'Best salon 3 years running' },
    { icon: Users, title: 'Expert Team', desc: '15+ certified professionals' },
    { icon: Sparkles, title: 'Premium Products', desc: 'Only the finest brands' },
    { icon: Award, title: 'Eco Friendly', desc: 'Sustainable beauty practices' },
  ];

  const team: TeamMember[] = [
    { name: 'Elena Rose', role: 'Lead Stylist', emoji: '👩‍🎨' },
    { name: 'Maria Gold', role: 'Skin Specialist', emoji: '🧖‍♀️' },
    { name: 'Sophie Belle', role: 'Makeup Artist', emoji: '💄' },
  ];

  return (
    <div>
      <section className="gradient-rose section-padding text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
        >
          About Us
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-lg mx-auto">
          Discover the story behind Glamour Parlour
        </p>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Beauty Is Our <span className="text-primary">Passion</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in 2014, Glamour Parlour has grown into one of the city's most beloved beauty destinations. Our team of expert stylists, estheticians, and therapists are dedicated to helping you look and feel your absolute best.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We use only premium products and stay ahead of the latest trends to bring you cutting-edge beauty treatments in a warm, welcoming environment.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((item, i) => (
                <div key={i} className="bg-secondary rounded-xl p-5 text-center">
                  <item.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-heading text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-10">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="text-5xl mb-3">{member.emoji}</div>
                <h4 className="font-heading font-semibold text-foreground">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
