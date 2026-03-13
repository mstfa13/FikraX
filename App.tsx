
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeroScene, StudioScene } from './components/QuantumScene';
import { ProcessFlowDiagram, TechStackDiagram, GrowthMetricDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, Code, Layout, Database, Globe, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import techbytesImg from './images/work/techbytes.png';
import mariamsgalleryImg from './images/work/mariamsgallery.png';
import zeeprivateImg from './images/work/zeeprivate.png';
import ascensionImg from './images/work/phoenix.png';

const TeamCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: parseFloat(delay) }}
      className="flex flex-col group items-center p-10 bg-white rounded-2xl border border-stone-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl transition-all duration-500 w-full hover:-translate-y-2"
    >
      <div className="w-20 h-20 bg-stone-50 rounded-full mb-6 flex items-center justify-center text-stone-300 group-hover:text-nobel-gold transition-colors duration-500">
        <div className="w-12 h-12 border border-current rounded-full flex items-center justify-center font-serif text-xl italic">{name.charAt(0)}</div>
      </div>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-2 tracking-tight">{name}</h3>
      <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em] text-center leading-relaxed">{role}</p>
    </motion.div>
  );
};

const CaseStudyCard = ({ title, category, description, image, link }: { title: string, category: string, description: string, image: string, link?: string }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
            onClick={() => link && window.open(link, '_blank')}
        >
            <div className="aspect-[4/5] bg-stone-100 rounded-2xl overflow-hidden mb-8 border border-stone-100 relative shadow-sm group-hover:shadow-2xl transition-all duration-700">
                <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="px-6 py-3 bg-white text-stone-900 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        {link ? 'Visit Website' : 'View Case Study'}
                    </div>
                </div>
            </div>
            <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.3em] text-nobel-gold uppercase">{category}</div>
            <h3 className="font-serif text-3xl text-stone-900 mb-4 group-hover:text-nobel-gold transition-colors tracking-tight">{title}</h3>
            <p className="text-stone-500 text-base leading-relaxed font-light line-clamp-3">{description}</p>
        </motion.div>
    );
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'Web Development', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzi8-PH3GJs5cm1kI40HeP2MZsjrMR31nuSIlAclHcbXm0n77KrKQ0k2GqvabguprPayA/exec';
      
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Crucial for bypassing strict CORS policies on Google Apps Script
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      
      // Because we use 'no-cors', the response type is 'opaque', making response.ok always 'false'.
      // If the fetch doesn't throw a network error, we have to assume the request was successfully dispatched.
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: 'Web Development', message: '' }); // Reset form
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              FIKRAX <span className="font-normal text-stone-500">AGENCY</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">About</a>
            <a href="#services" onClick={scrollToSection('services')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Services</a>
            <a href="#work" onClick={scrollToSection('work')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Work</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Contact</a>
            <a 
              href="#contact" 
              onClick={scrollToSection('contact')}
              className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
            >
              Start a Project
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">About</a>
            <a href="#services" onClick={scrollToSection('services')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Services</a>
            <a href="#work" onClick={scrollToSection('work')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Work</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Contact</a>
            <a 
              href="#contact" 
              onClick={scrollToSection('contact')}
              className="px-6 py-3 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer"
            >
              Start a Project
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-950">
        <HeroScene />
        
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/80" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-6 px-4 py-1.5 border border-nobel-gold/30 text-nobel-gold text-[10px] tracking-[0.3em] uppercase font-bold rounded-full backdrop-blur-md bg-white/5"
          >
            Cairo • Digital Excellence • Agency
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl lg:text-[10rem] font-medium leading-[0.85] mb-8 text-white tracking-tighter"
          >
            FIKRA-<span className="text-nobel-gold">X</span> <br/>
            <span className="italic font-normal text-nobel-gold/80 text-4xl md:text-6xl lg:text-7xl block mt-2 tracking-normal">Agency</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-stone-300 font-light leading-relaxed mb-12 text-balance"
          >
            We bridge the gap between visionary ideas and technical reality. Building high-performance digital products for the next generation of Egyptian industry.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center"
          >
             <a href="#about" onClick={scrollToSection('about')} className="group flex flex-col items-center gap-4 text-[10px] font-bold tracking-[0.3em] text-stone-400 hover:text-nobel-gold transition-colors cursor-pointer">
                <span>SCROLL TO EXPLORE</span>
                <div className="w-px h-12 bg-gradient-to-b from-nobel-gold to-transparent group-hover:h-16 transition-all duration-500"></div>
             </a>
          </motion.div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="about" className="py-32 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-5">
              <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">THE AGENCY</div>
              <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-[1.1] text-stone-900 tracking-tight">Digital Innovation <br/><span className="italic text-nobel-gold">In the Heart of Cairo</span></h2>
              <div className="w-24 h-[1px] bg-nobel-gold mb-8"></div>
              <p className="text-stone-500 font-mono text-xs uppercase tracking-widest">Est. 2024 • Cairo, Egypt</p>
            </div>
            <div className="lg:col-span-7 text-xl text-stone-600 leading-relaxed space-y-8 font-light">
              <p className="text-2xl text-stone-900 font-serif leading-relaxed">
                <span className="text-7xl float-left mr-4 mt-[-4px] font-serif text-nobel-gold leading-[0.8]">F</span>ikraX was founded on the belief that Egyptian businesses deserve world-class digital tools. We combine local market insights with global technology standards to create products that don't just work—they inspire.
              </p>
              <p>
                From sleek corporate websites to complex AI-driven data platforms, our team of designers and engineers works closely with you to turn your "Fikra" (idea) into a powerful digital reality. We are more than a vendor; we are your long-term technology partner.
              </p>
              <div className="pt-8 flex gap-12">
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">50+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Projects Launched</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">12</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Industry Awards</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">100%</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-[#F9F8F4] border-y border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white text-stone-500 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8 border border-stone-200 shadow-sm">
                            <Layout size={14} className="text-nobel-gold"/> OUR CAPABILITIES
                        </div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-10 text-stone-900 tracking-tight">Full-Spectrum <br/>Digital Solutions</h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-16">
                            <div className="space-y-4">
                                <div className="w-10 h-10 bg-stone-900 text-nobel-gold rounded-lg flex items-center justify-center shadow-lg">
                                    <Globe size={20} />
                                </div>
                                <h3 className="font-serif text-2xl text-stone-900">Web Systems</h3>
                                <p className="text-stone-500 text-sm leading-relaxed font-light">High-performance web applications and corporate ecosystems built for scale.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-10 h-10 bg-stone-900 text-nobel-gold rounded-lg flex items-center justify-center shadow-lg">
                                    <Phone size={20} />
                                </div>
                                <h3 className="font-serif text-2xl text-stone-900">Mobile Products</h3>
                                <p className="text-stone-500 text-sm leading-relaxed font-light">Intuitive iOS and Android experiences that keep users engaged and returning.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-10 h-10 bg-stone-900 text-nobel-gold rounded-lg flex items-center justify-center shadow-lg">
                                    <Database size={20} />
                                </div>
                                <h3 className="font-serif text-2xl text-stone-900">AI & Data</h3>
                                <p className="text-stone-500 text-sm leading-relaxed font-light">Custom machine learning models and data visualization for strategic insights.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-10 h-10 bg-stone-900 text-nobel-gold rounded-lg flex items-center justify-center shadow-lg">
                                    <Code size={20} />
                                </div>
                                <h3 className="font-serif text-2xl text-stone-900">Cloud Strategy</h3>
                                <p className="text-stone-500 text-sm leading-relaxed font-light">Robust infrastructure and DevOps to ensure 99.9% uptime and security.</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-nobel-gold/5 blur-3xl rounded-full"></div>
                        <ProcessFlowDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                    <div className="lg:col-span-4">
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">TECHNOLOGY</div>
                        <h2 className="font-serif text-5xl mb-8 text-stone-900 tracking-tight">Our Modern <br/><span className="italic text-nobel-gold">Tech Stack</span></h2>
                        <p className="text-stone-500 text-lg font-light leading-relaxed">We leverage the latest technologies to build scalable, secure, and high-performance digital products.</p>
                    </div>
                    <div className="lg:col-span-8">
                        <TechStackDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Impact Section */}
        <section className="py-32 bg-stone-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-nobel-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4"></div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-nobel-gold uppercase">GROWTH & IMPACT</div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-10 leading-tight tracking-tight">Driving Real Results <br/>for <span className="italic text-nobel-gold">Local Business</span></h2>
                        <p className="text-stone-400 text-xl font-light leading-relaxed mb-12">Our products are designed to scale. We track every metric to ensure your digital investment delivers tangible growth and efficiency.</p>
                        
                        <div className="grid grid-cols-2 gap-12">
                            <div>
                                <div className="text-4xl font-serif text-nobel-gold mb-2">2.4x</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Avg. Revenue Growth</p>
                            </div>
                            <div>
                                <div className="text-4xl font-serif text-nobel-gold mb-2">40%</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Op. Efficiency Gain</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-2xl">
                        <GrowthMetricDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">SELECTED WORK</div>
                        <h2 className="font-serif text-5xl md:text-6xl text-stone-900 tracking-tight">Crafting Digital <br/><span className="italic text-nobel-gold">Excellence</span></h2>
                    </div>
                    <div className="pb-2">
                        <button className="group flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase text-stone-900 hover:text-nobel-gold transition-colors">
                            View All Projects <div className="w-8 h-[1px] bg-stone-900 group-hover:bg-nobel-gold transition-colors"></div>
                        </button>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    <CaseStudyCard 
                        title="TechBytes Academy"
                        category="Featured Case Study"
                        description="Built a modern, scalable Learning Management System (LMS) that solved fragmented course delivery and student tracking. Providing a centralized, intuitive platform for video lessons, assignments, and progress monitoring."
                        image={techbytesImg}
                        link="https://techbytesacademy.com"
                    />
                    <CaseStudyCard 
                        title="Mariam's Gallery"
                        category="Web Experience"
                        description="A minimalist, high-end digital gallery showcasing contemporary art with a focus on immersive visual storytelling."
                        image={mariamsgalleryImg}
                        link="https://mariams-gallery.vercel.app/"
                    />
                    <CaseStudyCard 
                        title="Zeeprivate Boxing"
                        category="Fitness Platform"
                        description="A dynamic landing page and booking system for a premium boxing gym, focusing on high-energy visuals and seamless user flow."
                        image={zeeprivateImg}
                        link="https://boxing-nine.vercel.app/"
                    />
                    <CaseStudyCard 
                        title="Ascension Landing"
                        category="SaaS Landing Page"
                        description="A high-conversion landing page for a modern SaaS product, featuring clean typography and strategic call-to-actions."
                        image={ascensionImg}
                        link="https://ascension-landing.vercel.app/"
                    />
                </div>
            </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-32 bg-[#111] text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-nobel-gold/20 via-transparent to-transparent"></div>
            </div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block mb-10 text-[10px] font-bold tracking-[0.4em] text-nobel-gold uppercase">OUR PHILOSOPHY</div>
                    <h2 className="font-serif text-5xl md:text-7xl mb-12 leading-[1.1] tracking-tight">Design Meets <br/><span className="italic text-nobel-gold">Engineering</span></h2>
                    <p className="text-stone-400 text-2xl font-light leading-relaxed mb-16 italic">
                        "We don't just build software; we build the future of Egyptian business. Every line of code is a step towards a more digital, efficient, and innovative Egypt."
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-nobel-gold rounded-full mb-6 flex items-center justify-center text-stone-900 font-serif text-2xl italic">M</div>
                        <div className="text-lg font-serif mb-1 tracking-wide">Mostafa Akram</div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">Founder & CEO, FikraX Agency</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-[#F9F8F4] border-t border-stone-100">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
              <div className="lg:col-span-5">
                <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">GET IN TOUCH</div>
                <h2 className="font-serif text-5xl md:text-6xl mb-10 text-stone-900 tracking-tight">Let's Build Your <br/><span className="italic text-nobel-gold">Next Fikra</span></h2>
                <p className="text-stone-500 text-lg font-light leading-relaxed mb-12">Ready to transform your business? Contact us today for a consultation and let's start building something extraordinary together.</p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-stone-400 group-hover:text-nobel-gold group-hover:shadow-lg transition-all duration-500 border border-stone-100">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">Call Us</div>
                      <div className="text-xl font-serif text-stone-900">+201557525158</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-7">
                <div className="bg-white p-10 md:p-16 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-stone-100">
                  <form className="space-y-8" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="John Doe" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-nobel-gold/20 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="john@example.com" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-nobel-gold/20 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Phone Number</label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="+20 123 456 7890" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-nobel-gold/20 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Subject</label>
                        <select 
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-nobel-gold/20 transition-all outline-none text-stone-900 appearance-none cursor-pointer"
                        >
                          <option>Web Development</option>
                          <option>Mobile App</option>
                          <option>Data & AI Product</option>
                          <option>Other Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Message</label>
                      <textarea 
                        rows={5} 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Tell us about your project..." 
                        className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-nobel-gold/20 transition-all outline-none text-stone-900 placeholder:text-stone-300 resize-none"
                      ></textarea>
                    </div>
                    
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 text-green-700 rounded-xl text-sm border border-green-100">
                        Message sent successfully! We will get back to you soon.
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">
                        Failed to send message. Please try again later.
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-stone-900 text-white font-bold text-[10px] tracking-[0.4em] uppercase py-6 rounded-xl hover:bg-nobel-gold transition-all duration-500 shadow-xl hover:shadow-nobel-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-stone-950 text-stone-500 py-16 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2 tracking-widest">FIKRAX</div>
                <p className="text-sm max-w-xs">Empowering Egyptian businesses through innovative digital solutions.</p>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
                <a href="https://www.linkedin.com/company/fikrax/posts/?feedView=all&viewAsMember=true" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="https://www.instagram.com/fikrax.agency/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
        </div>
        <div className="text-center mt-12 text-[10px] text-stone-700 uppercase tracking-[0.2em]">
            © 2024 FikraX Agency. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
