import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Award, BookOpen, Heart, Sparkles } from 'lucide-react';

export function Conclusion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/40 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div 
        className="relative max-w-6xl mx-auto"
        style={{ scale, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-purple-400 tracking-[0.3em] text-sm uppercase mb-4">
            Final Thoughts
          </div>
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
            Conclusion
          </h2>
        </motion.div>

        {/* Main conclusion content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative mb-16"
        >
          <div className="relative p-12 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
            
            <div className="relative">
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-6 text-center" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                This EPQ has been an incredible journey of discovery, pushing the boundaries of what's possible 
                when combining theoretical knowledge with practical application.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed text-center max-w-4xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                Through months of dedicated research, experimentation, and refinement, we've demonstrated that 
                innovative thinking combined with rigorous methodology can lead to meaningful solutions for complex problems. 
                The insights gained extend far beyond the immediate scope, opening new avenues for future exploration.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Achievement highlights */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Award, label: 'Excellence', value: 'A*' },
            { icon: BookOpen, label: 'Pages', value: '85' },
            { icon: Heart, label: 'Passion', value: '100%' },
            { icon: Sparkles, label: 'Innovation', value: 'High' }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="relative p-6 rounded-2xl overflow-hidden text-center">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <item.icon className="w-10 h-10 mx-auto mb-3 text-purple-400" />
                  <div className="text-3xl mb-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 700 }}>
                    {item.value}
                  </div>
                  <div className="text-sm text-gray-400 tracking-wider uppercase">
                    {item.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Acknowledgments */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative p-10 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
            
            <div className="relative text-center">
              <h3 className="text-3xl mb-4 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                Acknowledgments
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                Special thanks to my supervisor for their invaluable guidance, my peers for their feedback and support, 
                and to everyone who contributed to making this project a reality. This journey has been transformative, 
                shaping not just my understanding of the subject matter, but my approach to problem-solving and innovation.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Final statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl opacity-50" />
            <div className="relative text-4xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400" 
              style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 300, fontStyle: 'italic' }}
            >
              "The future is written by those who dare to innovate"
            </div>
          </div>
          <div className="mt-8 text-gray-400 tracking-[0.3em] text-sm uppercase">
            — Joshan Randhawa
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
