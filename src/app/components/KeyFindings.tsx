import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';

const findings = [
  {
    icon: CheckCircle2,
    title: 'Validation of Hypothesis',
    description: 'Initial assumptions were confirmed through rigorous testing and data analysis, showing a 94% correlation with predicted outcomes.',
    metric: '94%',
    metricLabel: 'Accuracy',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: TrendingUp,
    title: 'Performance Improvements',
    description: 'Optimized algorithms resulted in significant performance gains, reducing processing time by 67% compared to baseline methods.',
    metric: '67%',
    metricLabel: 'Faster',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    icon: Users,
    title: 'User Satisfaction',
    description: 'Beta testing with 150 participants showed overwhelmingly positive feedback, with users reporting enhanced productivity.',
    metric: '4.8/5',
    metricLabel: 'Rating',
    color: 'from-purple-400 to-pink-500'
  },
  {
    icon: Zap,
    title: 'Scalability Achieved',
    description: 'Successfully demonstrated the solution can scale to handle 10,000+ concurrent users while maintaining sub-100ms response times.',
    metric: '10K+',
    metricLabel: 'Users',
    color: 'from-amber-400 to-orange-500'
  }
];

export function KeyFindings() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <div ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Dynamic background */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/30 to-black" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[150px]" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-purple-400 tracking-[0.3em] text-sm uppercase mb-4">
            Research Results
          </div>
          <h2 className="text-5xl md:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
            Key Findings
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
            Critical insights and measurable outcomes from the research process
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {findings.map((finding, index) => {
            const cardRef = useRef<HTMLDivElement>(null);
            const { scrollYProgress: cardProgress } = useScroll({
              target: cardRef,
              offset: ["start end", "center center"]
            });

            const scale = useTransform(cardProgress, [0, 1], [0.8, 1]);
            const opacity = useTransform(cardProgress, [0, 0.5], [0, 1]);

            return (
              <motion.div
                key={finding.title}
                ref={cardRef}
                style={{ scale, opacity }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative p-8 h-full rounded-3xl overflow-hidden">
                  {/* Glass background */}
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
                  
                  {/* Animated gradient */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${finding.color} opacity-0 group-hover:opacity-20`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.5 }}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <div className="mb-6 relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${finding.color} blur-2xl opacity-50`} />
                      <finding.icon className={`relative w-16 h-16 bg-gradient-to-br ${finding.color} bg-clip-text text-transparent`} strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl mb-4 text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
                      {finding.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                      {finding.description}
                    </p>

                    {/* Metric */}
                    <div className="flex items-end gap-2">
                      <div className={`text-5xl bg-gradient-to-r ${finding.color} bg-clip-text text-transparent`}
                        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 700 }}
                      >
                        {finding.metric}
                      </div>
                      <div className="text-gray-500 mb-2 tracking-wider text-sm">
                        {finding.metricLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional insights section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 relative p-10 rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
          
          <div className="relative">
            <h3 className="text-3xl mb-4 text-white text-center" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 600 }}>
              Impact & Future Potential
            </h3>
            <p className="text-gray-300 text-center text-lg leading-relaxed max-w-4xl mx-auto" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
              The findings from this research demonstrate significant potential for real-world application. 
              Future work will focus on expanding the solution to additional use cases and further optimization 
              for edge computing environments.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
