import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const technologies = [
  { name: 'React', category: 'Frontend', color: 'from-cyan-400 to-blue-500' },
  { name: 'TypeScript', category: 'Language', color: 'from-blue-500 to-indigo-500' },
  { name: 'Python', category: 'Backend', color: 'from-yellow-400 to-orange-500' },
  { name: 'TensorFlow', category: 'AI/ML', color: 'from-orange-500 to-red-500' },
  { name: 'Node.js', category: 'Runtime', color: 'from-green-400 to-emerald-500' },
  { name: 'PostgreSQL', category: 'Database', color: 'from-blue-400 to-cyan-500' },
  { name: 'Docker', category: 'DevOps', color: 'from-blue-500 to-cyan-400' },
  { name: 'AWS', category: 'Cloud', color: 'from-amber-400 to-orange-500' },
  { name: 'GraphQL', category: 'API', color: 'from-pink-500 to-purple-500' },
  { name: 'Jest', category: 'Testing', color: 'from-red-500 to-pink-500' },
  { name: 'Git', category: 'Version Control', color: 'from-orange-500 to-red-500' },
  { name: 'Figma', category: 'Design', color: 'from-purple-500 to-pink-500' }
];

export function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/20 to-black" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <motion.div 
        className="relative max-w-7xl mx-auto"
        style={{ y }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-blue-400 tracking-[0.3em] text-sm uppercase mb-4">
            Technology Stack
          </div>
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            Tools & Technologies
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            A comprehensive stack leveraging modern technologies to build robust, scalable solutions
          </p>
        </motion.div>

        {/* Floating tech cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.05,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="group relative"
            >
              <div className="relative p-6 h-full rounded-2xl overflow-hidden">
                {/* Glass background */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                
                {/* Gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Glow effect on hover */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`text-2xl mb-2 bg-gradient-to-r ${tech.color} bg-clip-text text-transparent`}
                    style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 700 }}
                  >
                    {tech.name}
                  </div>
                  <div className="text-xs text-gray-500 tracking-wider uppercase">
                    {tech.category}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="relative inline-block p-8 rounded-3xl">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl" />
            <div className="relative">
              <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                And many more libraries and frameworks...
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
