import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const timelineEvents = [
  {
    date: 'September 2024',
    title: 'Project Inception',
    description: 'Initial brainstorming and topic selection. Identified the core research question and outlined preliminary objectives.',
    position: 'left'
  },
  {
    date: 'October 2024',
    title: 'Literature Review',
    description: 'Comprehensive analysis of existing research, academic papers, and industry case studies to establish theoretical foundation.',
    position: 'right'
  },
  {
    date: 'November 2024',
    title: 'Methodology Development',
    description: 'Created detailed research methodology and experimental framework. Established metrics for success evaluation.',
    position: 'left'
  },
  {
    date: 'December 2024',
    title: 'Prototype Phase',
    description: 'Built initial prototypes and proof-of-concept implementations. Conducted preliminary testing and gathered early feedback.',
    position: 'right'
  },
  {
    date: 'January 2025',
    title: 'Data Collection',
    description: 'Systematic data gathering and analysis. Implemented tracking systems and measurement tools for comprehensive evaluation.',
    position: 'left'
  },
  {
    date: 'February 2025',
    title: 'Refinement & Testing',
    description: 'Iterative improvements based on data insights. Conducted extensive testing across multiple scenarios and edge cases.',
    position: 'right'
  },
  {
    date: 'March 2025',
    title: 'Final Implementation',
    description: 'Completed full-scale implementation with optimizations. Prepared comprehensive documentation and presentation materials.',
    position: 'left'
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
      
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <div className="text-blue-400 tracking-[0.3em] text-sm uppercase mb-4">
            Project Timeline
          </div>
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            Journey Through Time
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            Seven months of dedication, research, and innovation
          </p>
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          
          {/* Animated progress line */}
          <motion.div 
            className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 -translate-x-1/2 hidden md:block"
            style={{ height: lineHeight }}
          />

          {/* Timeline events */}
          <div className="space-y-24">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.date}
                initial={{ opacity: 0, x: event.position === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className={`md:w-1/2 ${event.position === 'right' ? 'md:ml-auto md:pl-12' : 'md:pr-12'}`}>
                  <div className="group relative">
                    {/* Glass card */}
                    <div className="relative p-8 rounded-3xl overflow-hidden">
                      <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative">
                        {/* Date badge */}
                        <div className="inline-block mb-4">
                          <div className="relative px-4 py-2 rounded-full overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/20" />
                            <span className="relative text-blue-400 text-sm tracking-wider" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                              {event.date}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-2xl md:text-3xl mb-3 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                          {event.title}
                        </h3>
                        
                        <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className={`hidden md:block absolute top-8 ${event.position === 'left' ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'}`}>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-md" />
                        <div className="relative w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
