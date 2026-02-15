'use client';

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Send, 
  Target, 
  MessageSquare, 
  Lightbulb,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Trophy,
  Star
} from "lucide-react";
import { challenges } from "../../lib/data/challenges";
import { useUser } from "../../lib/hooks/useUser";
import { useCompactMode } from "../../lib/hooks/useCompactMode";

// AI Partner personalities for challenges
const aiPartners = [
  {
    id: "skeptic",
    name: "The Skeptic",
    description: "Questions assumptions and pushes for clarity",
    color: "#FF006E",
    greeting: "I'll help you work through this, but I won't let you take shortcuts. Tell me what you're really trying to solve."
  },
  {
    id: "optimist",
    name: "The Optimist", 
    description: "Encourages exploration and creative solutions",
    color: "#00F0FF",
    greeting: "This is a great challenge to tackle! Let's brainstorm some approaches together."
  },
  {
    id: "literalist",
    name: "The Literalist",
    description: "Focuses on precision and concrete steps",
    color: "#8B5CF6",
    greeting: "Let's break this down systematically. What exactly are you working with?"
  }
];

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChallengePracticePage() {
  const params = useParams();
  const challengeId = params?.id as string;
  const challenge = challenges.find(c => c.id === challengeId);
  const { user, addSkillToken, completeLesson } = useUser();
  const { isCompact } = useCompactMode();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [selectedPartner, setSelectedPartner] = useState(aiPartners[0]);
  const [hasStarted, setHasStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [userMessageCount, setUserMessageCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Initialize with AI greeting
  useEffect(() => {
    if (challenge && !hasStarted) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: `**${selectedPartner.greeting}**

**Challenge:** ${challenge.title}

${challenge.description}

How would you like to approach this? 

*Tip: Have at least 3 meaningful exchanges with the AI to complete this challenge and earn a badge!*`,
          timestamp: new Date()
        }
      ]);
      setHasStarted(true);
    }
  }, [challenge, selectedPartner, hasStarted]);

  // Spacing classes based on compact mode
  const spacing = {
    section: isCompact ? 'py-6' : 'py-8',
    header: isCompact ? 'pt-16 pb-4' : 'pt-20 pb-6',
    card: isCompact ? 'p-4' : 'p-6',
    grid: isCompact ? 'gap-4' : 'gap-6',
    text: {
      hero: isCompact ? 'text-xl' : 'text-2xl',
      body: isCompact ? 'text-sm' : 'text-base',
      cardTitle: isCompact ? 'text-base' : 'text-lg',
      cardDesc: isCompact ? 'text-xs' : 'text-sm',
      message: isCompact ? 'text-sm' : 'text-base',
    }
  };

  const handleSend = () => {
    if (!input.trim() || isCompleted) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setUserMessageCount(prev => prev + 1);

    // Simulate AI response (in real app, this would call an API)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(input, selectedPartner.id),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);

      // Check for completion after AI response
      if (userMessageCount + 1 >= 3) {
        completeChallenge();
      }
    }, 1000);
  };

  const completeChallenge = () => {
    if (isCompleted) return;
    
    setIsCompleted(true);
    
    // Award badge for completing challenge
    const badgeName = `${selectedPartner.name} Collaborator`;
    const badgeDescription = `Successfully practiced with ${selectedPartner.name} on a real-world challenge`;
    
    addSkillToken({
      id: `challenge-${challengeId}-${Date.now()}`,
      name: badgeName,
      description: badgeDescription,
      earnedAt: new Date().toISOString(),
      context: `Completed: ${challenge?.title || 'Community Challenge'}`,
      lessonId: challengeId
    });
    
    // Mark challenge as completed
    completeLesson(challengeId, 'fluency');
    
    // Show completion message after a brief delay
    setTimeout(() => {
      setShowCompletion(true);
      const completionMessage: Message = {
        id: `completion-${Date.now()}`,
        role: "assistant",
        content: `**Challenge Complete! 🎉**\n\nYou've successfully practiced with ${selectedPartner.name} and earned the **${badgeName}** badge!\n\nThis shows your ability to collaborate with different AI personalities on real-world problems. Keep practicing to collect more badges!`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, completionMessage]);
    }, 500);
  };

  const handleMarkComplete = () => {
    if (isCompleted) return;
    completeChallenge();
  };

  const generateAIResponse = (userInput: string, partnerId: string) => {
    // Placeholder responses based on partner personality
    const responses: Record<string, string[]> = {
      skeptic: [
        "That's one approach, but have you considered the edge cases? What happens when...",
        "I see what you're getting at, but I'm not convinced yet. Can you provide a specific example?",
        "That's a common pattern, but it might not fit here. Let's question that assumption."
      ],
      optimist: [
        "I like where you're going with this! Have you thought about taking it even further?",
        "That's creative! What other angles could we explore here?",
        "Great thinking! This could really work. Let's build on that idea."
      ],
      literalist: [
        "Let's break this down into concrete steps. First...",
        "I need more specifics. Can you give me an exact example?",
        "That makes sense logically. Let me outline the precise sequence..."
      ]
    };
    
    const partnerResponses = responses[partnerId] || responses.skeptic;
    return partnerResponses[Math.floor(Math.random() * partnerResponses.length)];
  };

  if (!challenge) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Challenge not found</p>
          <Link 
            href="/challenges"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Challenges
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Challenge Header - Not fixed, just a regular header */}
      <div className={`${spacing.header} px-4`}>
        <div className="max-w-6xl mx-auto">
          <Link 
            href="/challenges"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Challenges
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-gray-500">Practicing:</span>
                <span className="text-xs font-medium text-pink-500">{challenge.title}</span>
              </div>
              <h1 className={`${spacing.text.hero} font-bold`}>{challenge.title}</h1>
            </div>
            
            {!isCompleted && (
              <div className="text-center">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-pink-500/10 text-pink-500 rounded-xl text-xs">
                  <Star className="w-3 h-3" />
                  <span>Progress: {userMessageCount} of 3</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`pb-24 px-4 ${spacing.section}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`grid lg:grid-cols-3 ${spacing.grid}`}>
            {/* Left Sidebar - Challenge Info & AI Partner */}
            <div className="lg:col-span-1 space-y-4">
              {/* Challenge Card */}
              <div className={`glass rounded-2xl ${spacing.card}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-pink-500" />
                  <span className="text-xs uppercase tracking-wider text-pink-500">Challenge</span>
                </div>
                <h1 className={`${spacing.text.cardTitle} font-bold mb-2`}>{challenge.title}</h1>
                <p className={`${spacing.text.cardDesc} text-gray-400 mb-3`}>{challenge.description}</p>
                <div className="flex flex-wrap gap-1">
                  {challenge.tags.map(tag => (
                    <span 
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Partner Selector */}
              <div className={`glass rounded-2xl ${spacing.card}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs uppercase tracking-wider text-cyan-400">AI Partner</span>
                </div>
                
                <div className="space-y-2">
                  {aiPartners.map(partner => (
                    <button
                      key={partner.id}
                      onClick={() => {
                        setSelectedPartner(partner);
                        // Reset user message count when switching partners
                        setUserMessageCount(0);
                        // Add system message about partner change
                        setMessages(prev => [
                          ...prev,
                          {
                            id: Date.now().toString(),
                            role: "assistant",
                            content: `*Switches to ${partner.name} personality.*\n\n${partner.greeting}\n\n*Note: Starting fresh with new AI partner.*`,
                            timestamp: new Date()
                          }
                        ]);
                      }}
                      className={`w-full p-3 rounded-xl text-left transition-all border ${
                        selectedPartner.id === partner.id
                          ? 'border-cyan-400/50 bg-cyan-400/10'
                          : 'border-white/5 hover:border-white/20 bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div 
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: partner.color }}
                        />
                        <span className="font-medium text-sm">{partner.name}</span>
                      </div>
                      <p className="text-xs text-gray-400">{partner.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className={`glass rounded-2xl ${spacing.card}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs uppercase tracking-wider text-yellow-400">Tips</span>
                </div>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li className="flex items-start gap-1">
                    <ChevronRight className="w-3 h-3 mt-0.5 text-cyan-400 flex-shrink-0" />
                    <span>Be specific about your context and constraints</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <ChevronRight className="w-3 h-3 mt-0.5 text-cyan-400 flex-shrink-0" />
                    <span>Push back if the AI's suggestions don't fit</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <ChevronRight className="w-3 h-3 mt-0.5 text-cyan-400 flex-shrink-0" />
                    <span>Ask for alternatives when stuck</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Chat Area */}
            <div className="lg:col-span-2">
              <div className="glass rounded-2xl overflow-hidden flex flex-col">
                {/* Messages */}
                <div className={`flex-1 p-4 space-y-3 overflow-y-auto ${isCompact ? 'max-h-80' : 'max-h-96'}`}>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div 
                          className={`${isCompact ? 'w-8 h-8' : 'w-10 h-10'} rounded-full flex items-center justify-center flex-shrink-0`}
                          style={{ 
                            backgroundColor: `${selectedPartner.color}20`,
                            border: `1px solid ${selectedPartner.color}40`
                          }}
                        >
                          <MessageSquare 
                            className={`${isCompact ? 'w-4 h-4' : 'w-5 h-5'}`} 
                            style={{ color: selectedPartner.color }}
                          />
                        </div>
                      )}
                      
                      <div 
                        className={`max-w-[80%] p-3 rounded-2xl ${
                          message.role === "user"
                            ? "bg-cyan-400/20 text-white border border-cyan-400/30"
                            : "bg-white/5 text-gray-200 border border-white/10"
                        }`}
                      >
                        <div className="prose prose-invert prose-sm max-w-none">
                          {message.content.split('\n').map((line, i) => (
                            <p key={i} className={line.startsWith('**') ? 'font-bold text-white mb-1' : 'mb-1'}>
                              {line.replace(/\*\*/g, '')}
                            </p>
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-white/10 bg-black/20">
                  {!isCompleted ? (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <textarea
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleSend();
                            }
                          }}
                          placeholder="Type your message..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 resize-none text-sm"
                          rows={isCompact ? 1 : 2}
                        />
                        <button
                          onClick={handleSend}
                          disabled={!input.trim()}
                          className="px-4 py-2 bg-cyan-400/20 text-cyan-400 rounded-xl font-medium hover:bg-cyan-400/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
                        >
                          <Send className="w-3 h-3" />
                          Send
                        </button>
                      </div>
                      <div className="text-center">
                        <div className="inline-flex items-center gap-1 px-3 py-1 bg-pink-500/10 text-pink-500 rounded-xl text-xs">
                          <Star className="w-3 h-3" />
                          <span>Progress: {userMessageCount} of 3 exchanges</span>
                        </div>
                        {userMessageCount >= 1 && (
                          <p className="text-xs text-gray-500 mt-1">
                            Keep going! You're making progress on this challenge.
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`${isCompact ? 'w-16 h-16' : 'w-20 h-20'} inline-flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-pink-500 mb-3`}
                      >
                        <Trophy className={`${isCompact ? 'w-8 h-8' : 'w-10 h-10'} text-white`} />
                      </motion.div>
                      <h3 className={`${isCompact ? 'text-xl' : 'text-2xl'} font-bold mb-2`}>Challenge Complete!</h3>
                      <p className="text-gray-400 mb-4 text-sm">
                        You earned: <span className="text-pink-500 font-medium">{selectedPartner.name} Collaborator</span> badge
                      </p>
                      <div className="flex gap-2 justify-center">
                        <Link 
                          href="/challenges"
                          className="px-4 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors text-sm"
                        >
                          Back to Challenges
                        </Link>
                        <Link 
                          href="/profile"
                          className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-white rounded-xl hover:opacity-90 transition-opacity text-sm"
                        >
                          View Profile
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}