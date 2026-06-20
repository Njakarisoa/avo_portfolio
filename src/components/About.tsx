'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Award, Target, Users, Zap, Calendar, Code, Briefcase } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: '5+', icon: Calendar },
  { label: 'Projects Completed', value: '50+', icon: Code },
  { label: 'Happy Clients', value: '30+', icon: Users },
  { label: 'Tech Stacks', value: '15+', icon: Briefcase },
];

const values = [
  {
    icon: Award,
    title: 'Quality',
    description: 'Delivering high-quality code and solutions',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Pushing boundaries with new technologies',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working together to achieve great results',
  },
  {
    icon: Zap,
    title: 'Efficiency',
    description: 'Optimizing processes and performance',
  },
];

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000 }: { end: string | number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const numEnd = typeof end === 'string' ? parseInt(end) : end;
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * numEnd));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{typeof end === 'string' && end.includes('+') ? '+' : ''}</span>;
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <motion.h2 
              className="heading-lg md:heading-xl font-poppins mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.p 
              className="text-foreground/60 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Développeur passionné, spécialisé dans la conception de solutions numériques à forte valeur ajoutée.
            </motion.p>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-4">À propos de moi</h3>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Développeur Full Stack expérimenté, spécialisé dans la création de solutions
                 numériques innovantes. Je conçois des applications web et mobiles modernes, 
                 sécurisées et évolutives en utilisant les meilleures 
                pratiques de développement logiciel et les technologies les plus récentes.
              </p>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Aujourd'hui, je suis spécialisé dans les technologies JavaScript modernes, 
                le développement d'applications mobiles et l'intégration de solutions d'intelligence artificielle. J'accorde une importance particulière à la qualité du code, à sa maintenabilité ainsi qu'à la conception
                 d'expériences utilisateur performantes, intuitives et innovantes.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="glass p-4 rounded-xl text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold gradient-text">
                      <AnimatedCounter end={stat.value} />
                    </div>
                    <div className="text-xs md:text-sm text-foreground/60">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-4">My Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {values.map((item, index) => (
                  <motion.div
                    key={index}
                    className="glass p-4 md:p-6 rounded-xl hover:bg-primary/5 transition-colors group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    <item.icon className="w-6 h-6 md:w-8 md:h-8 text-primary mb-2 md:mb-3 group-hover:scale-110 transition-transform" />
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-xs md:text-sm text-foreground/60">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}