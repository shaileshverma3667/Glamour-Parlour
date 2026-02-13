import { FC } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setCategory } from '../store/servicesSlice';

interface FadeUpVariants {
  hidden: { opacity: number; y: number };
  visible: (i: number) => { opacity: number; y: number; transition: { delay: number; duration: number } };
}

const fadeUp: FadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Services: FC = () => {
  const dispatch = useAppDispatch();
  const { items, selectedCategory } = useAppSelector((state) => state.services);
  const categories = ['All', ...Array.from(new Set(items.map((s) => s.category)))];
  const filtered = selectedCategory === 'All' ? items : items.filter((s) => s.category === selectedCategory);

  const handleCategoryChange = (category: string): void => {
    dispatch(setCategory(category));
  };

  return (
    <div>
      {/* Hero */}
      <section className="gradient-rose section-padding text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
        >
          Our Services
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-lg mx-auto">
          Choose from our wide range of premium beauty treatments
        </p>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((service, i) => (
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
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                  {service.category}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground mt-3 mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="font-heading text-xl font-bold text-primary">${service.price}</span>
                  <span className="text-xs text-muted-foreground">{service.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
