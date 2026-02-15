"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Users, Trophy, Zap, Brain, ArrowRight, Play, ChevronDown, Target } from 'lucide-react';
import { useCompactMode } from './lib/hooks/useCompactMode';

const features = [
  { 
    number: "01", 
    title: "Practice", 
    desc: "Real-world AI scenarios that push you to think critically",
    icon: Zap, 
    color: "#00F0FF" 
  },
  { 
    number: "02", 
    title: "Collaborate", 
    desc: "Work alongside your AI partner to solve real problems",
    icon: Users, 
    color: "#FF006E" 
  },
  { 
    number: "03", 
    title: "Master", 
    desc: "Build lasting skills through reflection and iteration",
    icon: Trophy, 
    color: "#8B5CF6" 
  },
];

const stats = [
  { icon: Brain, label: "Training Missions", value: "10", color: "#00F0FF" },
  { icon: Target, label: "Challenges", value: "∞", color: "#FF006E" },
  { icon: Zap, label: "Possibilities", value: "∞", color: "#8B5CF6" },
];

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const { isCompact } = useCompactMode();

  // Spacing classes based on compact mode
  const spacing = {
    section: isCompact ? 'py-8' : 'py-12',
    header: isCompact ? 'pt-16 pb-6' : 'pt-20 pb-8',
    card: isCompact ? 'p-4' : 'p-6',
    grid: isCompact ? 'gap-3' : 'gap-4',
    text: {
      hero: isCompact ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl' : 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl',
      section: isCompact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl',
      cardTitle: isCompact ? 'text-lg' : 'text-xl',
      cardDesc: isCompact ? 'text-sm' : 'text-base',
      stat: isCompact ? 'text-3xl sm:text-4xl' : 'text-5xl sm:text-6xl',
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className={`relative z-10 flex flex-col justify-center items-center px-4 ${spacing.header}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-4"
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span className="text-xs text-gray-300">The Collaboration Dojo</span>
          </motion.div>
          
          <h1 className={`${spacing.text.hero} font-black leading-none mb-4`}>
            <span className="block">MASTER</span>
            <span className="block text-gradient">
              AI WORKFLOWS
            </span>
          </h1>
          
          <p className={`${isCompact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'} text-gray-400 max-w-2xl mx-auto mb-6`}>
            Practice real problems. Build intuition. Become fluent in human-AI collaboration.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Link 
              href="/onboarding"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold text-sm rounded-2xl hover:bg-cyan-400 transition-all hover:scale-105"
            >
              <Play className="w-4 h-4" />
              Start Training
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/missions"
              className="inline-flex items-center gap-1 px-6 py-3 glass font-medium text-sm rounded-2xl hover:bg-white/10 transition-all"
            >
              Browse Missions
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-8 border border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/50 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className={`relative z-10 px-4 ${spacing.section}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-cyan-400 text-xs uppercase tracking-[0.3em] mb-2">How It Works</p>
            <h2 className={`${spacing.text.section} font-black`}>Your Path to Mastery</h2>
          </motion.div>
          
          <div className={`grid md:grid-cols-3 ${spacing.grid}`}>
            {features.map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={i}
                  className={`group relative glass rounded-3xl hover:border-cyan-400/50 transition-all cursor-pointer ${spacing.card}`}
                  onMouseEnter={() => setHoveredFeature(i)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  whileHover={{ y: -6 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className={`${isCompact ? 'w-12 h-12' : 'w-14 h-14'} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}
                      style={{ background: `${feature.color}20`, border: `2px solid ${feature.color}40` }}
                    >
                      <IconComponent className={`${isCompact ? 'w-6 h-6' : 'w-7 h-7'}`} style={{ color: feature.color }} />
                    </div>
                    <span className="text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className={`${spacing.text.cardTitle} font-bold mb-2`}>{feature.title}</h3>
                  <p className={`${spacing.text.cardDesc} text-gray-400`}>{feature.desc}</p>
                  
                  {hoveredFeature === i && (
                    <motion.div
                      className="absolute inset-0 rounded-3xl -z-10"
                      style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}15, transparent 70%)` }}
                      layoutId="feature-highlight"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`relative z-10 px-4 border-y border-white/10 ${spacing.section}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-pink-500/5" />
        
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 md:gap-12 relative">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className={`${isCompact ? 'w-16 h-16' : 'w-20 h-20'} mx-auto mb-3 rounded-2xl flex items-center justify-center`}
                style={{ background: `${stat.color}20`, border: `2px solid ${stat.color}40` }}
              >
                <stat.icon className={`${isCompact ? 'w-8 h-8' : 'w-10 h-10'}`} style={{ color: stat.color }} />
              </div>
              <div className={`${spacing.text.stat} font-black`} style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={`relative z-10 px-4 text-center overflow-hidden ${spacing.section}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className={`${isCompact ? 'w-16 h-16' : 'w-24 h-24'} mx-auto mb-4 rounded-3xl bg-gradient-to-br from-cyan-400 to-pink-500 flex items-center justify-center`}>
              <Sparkles className={`${isCompact ? 'w-8 h-8' : 'w-12 h-12'} text-white`} />
            </div>
            <h2 className={`${spacing.text.section} font-black mb-4`}>
              Ready to Start?
            </h2>
            <p className={`${isCompact ? 'text-base' : 'text-lg'} text-gray-400 mb-6 max-w-xl mx-auto`}>
              Join the dojo. Transform how you work with AI through hands-on practice.
            </p>
            <Link 
              href="/onboarding"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-400 to-pink-500 text-white font-bold text-sm rounded-2xl hover:opacity-90 transition-all hover:scale-105"
            >
              Enter The Dojo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">T</span>
            </div>
            <span className="text-gray-500 text-xs">© 2026 TANDEM</span>
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}