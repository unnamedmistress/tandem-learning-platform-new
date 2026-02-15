"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Filter, Target, TrendingUp, MessageCircle } from "lucide-react";
import { challenges as initialChallenges } from "../lib/data/challenges";
import { Challenge } from "../lib/types";
import { Pagination } from "../components/Pagination";
import { useCompactMode } from "../lib/hooks/useCompactMode";

const categoryColors: Record<string, string> = {
  workplace: "#00F0FF",
  communication: "#FF006E",
  technical: "#8B5CF6",
  creative: "#F59E0B",
  career: "#10B981",
  personal: "#EC4899",
};

const ITEMS_PER_PAGE = 6;

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [filter, setFilter] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const { isCompact } = useCompactMode();

  const allTags = Array.from(
    new Set(challenges.flatMap((c) => c.tags))
  ).sort();

  const filteredChallenges = filter
    ? challenges.filter((c) => c.tags.includes(filter))
    : challenges;

  // Pagination for filtered results
  const totalItems = filteredChallenges.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentChallenges = filteredChallenges.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset page when filter changes
  const handleFilterChange = (tag: string | null) => {
    setFilter(tag);
    setCurrentPage(1);
  };

  const handleVote = (challengeId: string) => {
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId ? { ...c, votes: c.votes + 1 } : c
      )
    );
  };

  // Spacing classes based on compact mode
  const spacing = {
    section: isCompact ? 'py-8' : 'py-12',
    header: isCompact ? 'pt-16 pb-6' : 'pt-20 pb-8',
    card: isCompact ? 'p-4' : 'p-6',
    grid: isCompact ? 'gap-4' : 'gap-6',
    text: {
      hero: isCompact ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl' : 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl',
      body: isCompact ? 'text-base' : 'text-lg sm:text-xl',
      cardTitle: isCompact ? 'text-lg' : 'text-xl sm:text-2xl',
      cardDesc: isCompact ? 'text-sm' : 'text-sm sm:text-base',
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <section className={`px-4 relative overflow-hidden ${spacing.header}`}>
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-pink-500/5 to-transparent pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={`${isCompact ? 'w-10 h-10' : 'w-12 h-12'} rounded-xl bg-pink-500/20 flex items-center justify-center border border-pink-500/30`}>
              <Target className={`${isCompact ? 'w-5 h-5' : 'w-6 h-6'} text-pink-500`} />
            </div>
            <p className="text-pink-500 text-sm uppercase tracking-[0.3em]">
              Community
            </p>
          </motion.div>
          
          <motion.h1 
            className={`${spacing.text.hero} font-black mb-4`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Real World
            <span className="block text-gradient">
              Challenges
            </span>
          </motion.h1>
          
          <motion.p 
            className={`${spacing.text.body} text-gray-400 max-w-2xl`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Vote on scenarios. Submit your own. Learn from the community.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="px-4 pb-6 sticky top-24 z-30">
        <div className="max-w-6xl mx-auto">
          <div className={`glass rounded-2xl ${isCompact ? 'p-3' : 'p-4'}`}>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 text-gray-400 mr-2">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Filter:</span>
              </div>
              <button
                onClick={() => handleFilterChange(null)}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                  filter === null 
                    ? 'bg-white text-black' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                All
              </button>
              {allTags.slice(0, 8).map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleFilterChange(tag)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all capitalize ${
                    filter === tag 
                      ? 'bg-cyan-400 text-black' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Grid */}
      <section className={`px-4 ${spacing.section} pb-20`}>
        <div className={`max-w-6xl mx-auto grid md:grid-cols-2 ${spacing.grid}`}>
          {currentChallenges.map((challenge, index) => (
            <Link key={challenge.id} href={`/challenge/${challenge.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group glass rounded-3xl hover:border-pink-500/50 transition-all cursor-pointer ${spacing.card}`}
              >
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {challenge.tags.slice(0, 3).map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Title */}
                <h3 className={`${spacing.text.cardTitle} font-bold mb-2 group-hover:text-pink-500 transition-colors`}>
                  {challenge.title}
                </h3>
                
                {/* Description */}
                <p className={`${spacing.text.cardDesc} text-gray-400 mb-4`}>
                  {challenge.description}
                </p>
                
                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MessageCircle className="w-3 h-3" />
                    <span>Submitted by {challenge.submittedBy}</span>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleVote(challenge.id);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-pink-500/10 text-pink-500 hover:bg-pink-500 hover:text-black transition-all font-medium text-sm"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{challenge.votes}</span>
                  </button>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
        
        {currentChallenges.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className={`${isCompact ? 'w-16 h-16' : 'w-20 h-20'} mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10`}>
              <TrendingUp className={`${isCompact ? 'w-8 h-8' : 'w-10 h-10'} text-gray-500`} />
            </div>
            <p className="text-gray-400 mb-2">No challenges found</p>
            <p className="text-gray-500 text-sm">Try a different filter</p>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
            compact={isCompact}
          />
        )}
      </section>
    </div>
  );
}