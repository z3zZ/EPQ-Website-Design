import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Search, BookOpen, FlaskConical, Rocket } from 'lucide-react';

const phases = [
  {
    icon: Search,
    title: 'Discovery',
    phase: 'Phase 01',
    description: 'Initial research and problem identification. Explored existing solutions and identified gaps in current technology.',
    color: 'from-blue-400 to-cyan-400',
    duration: 'Week 1-3'
  },
  {
    icon: BookOpen,
    title: 'Research',
    phase: 'Phase 02',
    description: 'Deep dive into academic papers, industry reports, and technical documentation to build theoretical foundation.',
    color: 'from-purple-400 to-pink-400',
    duration: 'Week 4-8'
  },
  {
    icon: FlaskConical,
    title: 'Experimentation',
    phase: 'Phase 03',
    description: 'Prototyping and testing various approaches. Iterating based on results and feedback from initial experiments.',
    color: 'from-amber-400 to-orange-400',
    duration: 'Week 9-14'
  },
  {
    icon: Rocket,
    title: 'Implementation',
    phase: 'Phase 04',
    description: 'Building the final solution with refined methodologies. Documenting findings and preparing for presentation.',
    color: 'from-green-400 to-emerald-400',
    duration: 'Week 15-20'
  }
];

export function ResearchPhases() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4">
      <div className="absolute inset-0 bg-black" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="text-blue-400 tracking-[0.3em] text-sm uppercase mb-4">
            Research Journey
          </div>
          <h2 className="text-5xl md:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Four Phases of Discovery
          </h2>
        </motion.div>

        <div className="space-y-32">
          {phases.map((phase, index) => {
            const ref = useRef<HTMLDivElement>(null);
            const { scrollYProgress: phaseProgress } = useScroll({
              target: ref,
              offset: ["start end", "end start"]
            });

            const x = useTransform(
              phaseProgress,
              [0, 0.5, 1],
              index % 2 === 0 ? [-100, 0, 100] : [100, 0, -100]
            );

            const opacity = useTransform(phaseProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
            const scale = useTransform(phaseProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

            return (
              <motion.div
                key={phase.title}
                ref={ref}
                style={{ opacity, scale }}
                className="relative"
              >
                <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                  {/* Icon and phase number */}
                  <motion.div
                    style={{ x: index % 2 === 0 ? x : undefined }}
                    className={`relative ${index % 2 === 1 ? 'md:col-start-2' : ''}`}
                  >
                    <div className="relative inline-block">
                      {/* Glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${phase.color} blur-3xl opacity-30`} />
                      
                      {/* Icon container */}
                      <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl rotate-6" />
                        <div className={`absolute inset-0 bg-gradient-to-br ${phase.color} opacity-10 rounded-3xl -rotate-6`} />
                        
                        <div className="absolute inset-0 flex items-center justify-center">
                          <phase.icon className="w-24 h-24 md:w-32 md:h-32 text-white" strokeWidth={1} />
                        </div>
                      </div>

                      {/* Phase number */}
                      <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-8xl opacity-10 bg-gradient-to-r ${phase.color} bg-clip-text text-transparent`}
                        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 900 }}
                      >
                        0{index + 1}
                      </div>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    style={{ x: index % 2 === 1 ? x : undefined }}
                    className={`${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}
                  >
                    <div className="relative p-10 rounded-3xl overflow-hidden group">
                      <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${phase.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />
                      
                      <div className="relative">
                        <div className={`text-sm tracking-[0.3em] uppercase mb-3 bg-gradient-to-r ${phase.color} bg-clip-text text-transparent`}>
                          {phase.phase}
                        </div>
                        <h3 className="text-4xl md:text-5xl mb-4 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                          {phase.title}
                        </h3>
                        <div className="text-gray-400 mb-6" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                          {phase.duration}
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
