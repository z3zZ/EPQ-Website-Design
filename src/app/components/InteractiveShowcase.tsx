import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { Code2, Database, Globe, Cpu } from 'lucide-react';

const showcaseItems = [
  {
    icon: Code2,
    title: 'Frontend Excellence',
    description: 'Modern React with TypeScript for type-safe, scalable applications',
    gradient: 'from-blue-500 to-cyan-500',
    rotation: -5
  },
  {
    icon: Database,
    title: 'Data Architecture',
    description: 'Robust database design and efficient query optimization',
    gradient: 'from-purple-500 to-pink-500',
    rotation: 5
  },
  {
    icon: Globe,
    title: 'Web Technologies',
    description: 'Progressive web apps with offline-first capabilities',
    gradient: 'from-green-500 to-emerald-500',
    rotation: -3
  },
  {
    icon: Cpu,
    title: 'AI Integration',
    description: 'Machine learning models for intelligent automation',
    gradient: 'from-orange-500 to-red-500',
    rotation: 4
  }
];

export function InteractiveShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-cyan-400 tracking-[0.3em] text-sm uppercase mb-4">
            Interactive Demo
          </div>
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
            Technical Showcase
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            Hover to explore the technical capabilities demonstrated in this project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {showcaseItems.map((item, index) => (
            <ShowcaseCard
              key={item.title}
              item={item}
              index={index}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface ShowcaseCardProps {
  item: typeof showcaseItems[0];
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function ShowcaseCard({ item, index, isHovered, onHover, onLeave }: ShowcaseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onLeave();
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className="relative"
    >
      <motion.div
        className="relative h-full p-8 rounded-3xl overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        style={{ transform: `rotate(${item.rotation}deg)` }}
      >
        {/* Glass background */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
        
        {/* Gradient overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0`}
          animate={{ opacity: isHovered ? 0.2 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Glow effect */}
        <motion.div
          className={`absolute -inset-2 bg-gradient-to-r ${item.gradient} blur-xl opacity-0`}
          animate={{ opacity: isHovered ? 0.3 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="relative" style={{ transform: 'translateZ(50px)' }}>
          {/* Icon */}
          <motion.div
            className="mb-6"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 5 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} p-0.5`}>
              <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center">
                <item.icon className="w-8 h-8 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <h3 
            className={`text-2xl mb-3 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}
          >
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            {item.description}
          </p>

          {/* Decorative dots */}
          <div className="flex gap-2 mt-6">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.gradient}`}
                animate={{
                  scale: isHovered ? [1, 1.2, 1] : 1,
                  opacity: isHovered ? [0.5, 1, 0.5] : 0.5
                }}
                transition={{
                  duration: 1,
                  repeat: isHovered ? Infinity : 0,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
