'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Smartphone, Bot, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Build modern, responsive web applications using cutting-edge technologies like React, Next.js, and Node.js.',
    features: ['Custom Web Apps', 'E-commerce Solutions', 'CMS Integration', 'API Development'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Create cross-platform mobile applications with native-like performance using Flutter and React Native.',
    features: ['iOS & Android Apps', 'Cross-platform Solutions', 'App Store Optimization', 'Push Notifications'],
  },
  {
    icon: Bot,
    title: 'AI & Automation',
    description: 'Leverage artificial intelligence and automation to streamline processes and enhance user experiences.',
    features: ['Chatbots', 'Process Automation', 'Data Analysis', 'Predictive Models'],
  },
  {
    icon: TrendingUp,
    title: 'Consulting',
    description: 'Provide expert guidance on technology strategy, architecture decisions, and best practices.',
    features: ['Technical Audits', 'Architecture Design', 'Team Training', 'Digital Transformation'],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
              My <span className="gradient-text">Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional services I offer to help you achieve your goals
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="glass p-8 rounded-xl group hover:bg-white/5 transition-all hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}