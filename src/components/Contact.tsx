import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xrbkzzvy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        alert('Message sent successfully! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      alert('Failed to send message. Please try again or contact me directly.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socials = [
    { name: 'Email', icon: Mail, href: 'mailto:snappyapple7343@gmail.com', color: 'from-red-500 to-pink-500' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/Snappyapple734354', color: 'from-gray-500 to-gray-700' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/noah-a-32195b355/', color: 'from-blue-500 to-blue-700' },
    { name: 'Twitter', icon: Twitter, href: 'https://x.com/SnappyApple7343', color: 'from-cyan-400 to-blue-500' },
  ];

  return (
    <section id="contact" className="py-32 relative">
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
              Let's Connect
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I’m all about building, creating, and pushing ideas past the ordinary. If you’ve got a vision, a project, or just something wild you want to make real, let’s make it happen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
                <MessageCircle className="text-cyan-400" />
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder=" "
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="peer bg-white/5 border-white/20 text-white placeholder-transparent focus:border-cyan-400 rounded-lg h-14"
                      required
                    />
                    <label className="absolute left-3 -top-2.5 bg-gray-900 px-2 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-cyan-400 peer-focus:bg-gray-900">
                      Your Name
                    </label>
                  </div>

                  <div className="relative">
                    <Input
                      type="email"
                      placeholder=" "
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="peer bg-white/5 border-white/20 text-white placeholder-transparent focus:border-cyan-400 rounded-lg h-14"
                      required
                    />
                    <label className="absolute left-3 -top-2.5 bg-gray-900 px-2 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-cyan-400 peer-focus:bg-gray-900">
                      Your Email
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <Input
                    type="text"
                    placeholder=" "
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="peer bg-white/5 border-white/20 text-white placeholder-transparent focus:border-cyan-400 rounded-lg h-14"
                    required
                  />
                  <label className="absolute left-3 -top-2.5 bg-gray-900 px-2 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-cyan-400 peer-focus:bg-gray-900">
                    Subject
                  </label>
                </div>

                <div className="relative">
                  <Textarea
                    placeholder=" "
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="peer bg-white/5 border-white/20 text-white placeholder-transparent focus:border-cyan-400 rounded-lg min-h-32 resize-none"
                    required
                  />
                  <label className="absolute left-3 -top-2.5 bg-gray-900 px-2 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-cyan-400 peer-focus:bg-gray-900">
                    Your Message
                  </label>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                    ) : (
                      <>
                        <Send size={20} className="mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-3xl font-bold mb-8 text-white">Let's Build the Future</h3>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  Whether it’s coding, content, or an idea that needs energy behind it, I’m always down to connect with people who want to create. Don’t just hit me up with “what is”, reach out with “what could be.”
                </p>
                <p>
                  I’m here for collaborations that challenge me, projects that make an impact, and connections that go further than small talk.
                </p>
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-6 text-white">Connect With Me</h4>
              <div className="grid grid-cols-2 gap-4">
                {socials.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href === '#' ? undefined : social.href}
                    target={social.href === '#' ? undefined : "_blank"}
                    rel={social.href === '#' ? undefined : "noopener noreferrer"}
                    onClick={social.href === '#' ? (e) => e.preventDefault() : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className={`group ${social.href === '#' ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center transition-all duration-300 ${social.href === '#' ? 'opacity-50' : 'hover:bg-white/10'}`}>
                      <div className={`w-10 h-10 mx-auto mb-3 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <social.icon size={20} className="text-white" />
                      </div>
                      <span className="text-sm text-gray-300 font-semibold">
                        {social.href === '#' ? `${social.name} - Coming Soon` : social.name}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;