import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Brain, Code, Lightbulb, Target } from 'lucide-react';

const stats = [
  { icon: Brain, label: 'Research Hours', value: '200+', color: 'from-blue-500 to-cyan-500' },
  { icon: Code, label: 'Lines of Code', value: '5,000+', color: 'from-purple-500 to-pink-500' },
  { icon: Lightbulb, label: 'Innovations', value: '15+', color: 'from-amber-500 to-orange-500' },
  { icon: Target, label: 'Milestones', value: '12', color: 'from-green-500 to-emerald-500' },
];

export function ProjectOverview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
      
      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div 
          className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500 rounded-full blur-[150px]"
          animate={{ 
            x: [0, -100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <motion.div 
        className="relative max-w-7xl mx-auto"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Project Overview
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            This EPQ explores the intersection of artificial intelligence, machine learning, 
            and human-computer interaction to create meaningful solutions for tomorrow's challenges.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          style={{ y }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Glass card */}
              <div className="relative p-8 rounded-3xl overflow-hidden">
                {/* Glassmorphism background */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                
                {/* Gradient hover effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                <div className="relative">
                  <stat.icon className={`w-12 h-12 mb-4 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} strokeWidth={1.5} />
                  <div className={`text-4xl mb-2 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 700 }}>
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm tracking-wider" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main content sections */}
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative">
              <h3 className="text-3xl mb-4 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                The Question
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                "How can we leverage emerging technologies to solve real-world problems 
                while maintaining ethical considerations and accessibility for all users?"
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative p-10 rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10" />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative">
              <h3 className="text-3xl mb-4 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                The Approach
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                Through extensive research, prototyping, and iterative development, this project 
                combines theoretical knowledge with practical application to create innovative solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
