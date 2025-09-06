import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Target, Sparkles } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: Brain,
      title: 'Visionary Thinker',
      description: 'I don’t just think about today; I’m designing for tomorrow. My focus is on creating projects that live beyond the trend, that actually mean something in the long run.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      title: 'Digital Creator',
      description: 'From websites to editing software to short-form content, I’m constantly experimenting with new ways to bring ideas to life. Code and creativity aren’t separate for me, they’re fuel for each other.',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Target,
      title: 'Problem Solver',
      description: 'Obstacles aren’t roadblocks, they’re challenges to beat. Every bug, every failed attempt, every late night of work is just proof that I’m getting closer to something better.',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: Sparkles,
      title: 'Experience Creator',
      description: 'I don’t just make content or write code, I design experiences. Things people can feel, interact with, and remember. If it doesn’t make an impact, it’s not finished yet.',
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8">
            <span className="bg-gradient-to-r from-white via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              About Carix
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I’m a builder, creator, and dream-chaser. Whether it’s coding a platform, editing a story into motion, or sketching out the next big idea, I’m driven by the grind of turning visions into reality. My mission is simple: create things that last, inspire, and move people.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${card.gradient} flex items-center justify-center mb-6 relative z-10`}>
                  <card.icon size={28} className="text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white relative z-10">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed relative z-10">{card.description}</p>
                
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-md border border-white/10 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              My Philosophy
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              “I’m not waiting for opportunities, I’m building them. Every setback is fuel, every late night is an investment, and every project is a step closer to the life I see in my head. The grind now is the freedom later. I’d rather fail chasing my vision than succeed living someone else’s.”
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Innovation', 'Creativity', 'Excellence', 'Impact'].map((value) => (
                <span
                  key={value}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-full text-cyan-300 font-semibold"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;