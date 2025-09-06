import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Zap, Palette, Code, Globe } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Neural Interface',
      category: 'AI/UX',
      description: 'A revolutionary brain-computer interface design that redefines human-digital interaction.',
      fullDescription: 'This project explores the future of human-computer interaction through neural interfaces. Using advanced AI algorithms and intuitive design patterns, it creates a seamless bridge between thought and digital action. The interface adapts to user patterns, learns from interactions, and provides unprecedented control over digital environments.',
      image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg',
      tech: ['React', 'TensorFlow', 'WebGL', 'Node.js'],
      icon: Zap,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'Quantum Portfolio',
      category: 'Web Design',
      description: 'A multi-dimensional portfolio that exists across parallel realities of creativity.',
      fullDescription: 'An experimental portfolio website that challenges conventional design paradigms. Using quantum-inspired UI patterns, parallel narrative structures, and reality-bending animations, it creates a unique browsing experience that adapts to user consciousness and browsing patterns.',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
      tech: ['Three.js', 'GSAP', 'WebXR', 'TypeScript'],
      icon: Palette,
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      id: 3,
      title: 'Syntactic Dreams',
      category: 'Creative Coding',
      description: 'An AI-powered code generator that writes poetry through algorithms.',
      fullDescription: 'A groundbreaking fusion of artificial intelligence and creative expression. This system generates both functional code and poetic narratives, exploring the intersection of logic and creativity. It demonstrates how AI can be a creative partner rather than just a tool.',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      tech: ['Python', 'GPT-4', 'Flask', 'PostgreSQL'],
      icon: Code,
      gradient: 'from-green-500 to-teal-500',
    },
    {
      id: 4,
      title: 'Metaverse Gateway',
      category: 'VR/AR',
      description: 'The portal to infinite digital worlds and immersive experiences.',
      fullDescription: 'A comprehensive virtual reality platform that serves as a gateway to multiple digital worlds. Users can create, share, and explore immersive experiences across different realities, from educational environments to creative spaces and social hubs.',
      image: 'https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg',
      tech: ['Unity', 'C#', 'WebXR', 'Blockchain'],
      icon: Globe,
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section id="portfolio" className="py-32 relative">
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
              Portfolio
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Coming soon
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Blurred Portfolio Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 blur-sm opacity-30 pointer-events-none">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="relative group"
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20`} />
                    
                    <div className="absolute top-4 left-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                        <project.icon size={20} className="text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm bg-gradient-to-r ${project.gradient} text-white font-semibold`}>
                        {project.category}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gray-900/90 backdrop-blur-md border border-white/20 rounded-3xl p-12 max-w-md mx-auto">
                <motion.div
                  animate={{ 
                    background: [
                      'linear-gradient(45deg, #00D4FF, #8B5CF6)',
                      'linear-gradient(45deg, #8B5CF6, #00D4FF)',
                      'linear-gradient(45deg, #00D4FF, #8B5CF6)',
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                >
                  <Zap size={32} className="text-white" />
                </motion.div>
                
                <h3 className="text-4xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Coming Soon
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Extraordinary projects are being crafted. 
                  <br />
                  The future is loading...
                </p>
                
                <motion.div
                  animate={{ width: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-6 mx-auto"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Portfolio;