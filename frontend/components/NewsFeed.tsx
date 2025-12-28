'use client'
import React, { useState, useMemo } from 'react';
import { Zap, ExternalLink, Clock, TrendingUp, Code, Cpu, FlaskConical, Sparkles, ArrowUpRight, Flame } from 'lucide-react';

// Mock data
const generateMockData = () => {
  const now = new Date();
  const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000);

  return [
    {
      id: '1',
      title: 'OpenAI Releases GPT-5 with Breakthrough Reasoning Capabilities',
      url: 'https://example.com',
      category: 'AI',
      summary: 'New model shows 40% improvement in complex reasoning tasks and multimodal understanding.',
      keyInsights: [
        'Native code execution enables real-time debugging assistance',
        'Context window extended to 500K tokens for entire codebases',
        'Reduced hallucination rate by 60% in technical documentation'
      ],
      source: 'OpenAI Blog',
      trending: true,
      publishedAt: new Date(now.getTime() - 45 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      title: 'Vercel Announces Native Edge Database with Sub-10ms Global Queries',
      url: 'https://example.com',
      category: 'DevTools',
      summary: 'New distributed database infrastructure promises unprecedented performance for serverless apps.',
      keyInsights: [
        'Automatic data replication across 300+ edge locations',
        'Built-in connection pooling reduces cold start latency by 90%',
        'Zero-config integration with Next.js and React Server Components'
      ],
      source: 'Vercel',
      trending: true,
      publishedAt: new Date(now.getTime() - 90 * 60 * 1000).toISOString()
    },
    {
      id: '3',
      title: 'Novel Graph Algorithm Solves NP-Hard Problems in Polynomial Time',
      url: 'https://example.com',
      category: 'Research',
      summary: 'MIT researchers discover approximation technique that challenges computational complexity theory.',
      keyInsights: [
        'Achieves 99.9% accuracy for traveling salesman problem on graphs with 10K+ nodes',
        'Algorithm leverages quantum-inspired tensor network optimization',
        'Open-source implementation available in Rust and Python'
      ],
      source: 'ArXiv',
      publishedAt: new Date(todayStart.getTime() + 3 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '4',
      title: 'GitHub Copilot Workspace Enters General Availability',
      url: 'https://example.com',
      category: 'DevTools',
      summary: 'Full IDE integration brings AI-powered pair programming to every developer workflow.',
      keyInsights: [
        'Understands project context across multiple repositories',
        'Generates comprehensive test suites with 85% code coverage',
        'Natural language code reviews catch 40% more bugs than traditional linters'
      ],
      source: 'GitHub Blog',
      publishedAt: new Date(todayStart.getTime() + 8 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '5',
      title: 'Rust Foundation Announces Memory Safety Initiative for C/C++ Codebases',
      url: 'https://example.com',
      category: 'General',
      summary: 'New tooling enables gradual migration from unsafe code with automated refactoring support.',
      keyInsights: [
        'Interop layer allows calling Rust from C++ without FFI overhead',
        'Static analyzer identifies memory safety violations in legacy code',
        'Major tech companies commit to migrating critical infrastructure'
      ],
      source: 'Rust Blog',
      publishedAt: new Date(yesterdayStart.getTime() + 10 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '6',
      title: 'DeepMind Solves Protein Folding for All Known Organisms',
      url: 'https://example.com',
      category: 'AI',
      summary: 'AlphaFold 4 achieves atomic-level accuracy for 214 million protein structures.',
      keyInsights: [
        'Drug discovery timeline reduced from years to weeks',
        'New architecture processes full genomes in under 60 seconds',
        'Open database provides free access to pharmaceutical researchers'
      ],
      source: 'Nature',
      publishedAt: new Date(yesterdayStart.getTime() + 14 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '7',
      title: 'WebGPU Adoption Reaches 85% of Browser Market Share',
      url: 'https://example.com',
      category: 'General',
      summary: 'Native GPU acceleration enables console-quality gaming and ML inference in browsers.',
      keyInsights: [
        'Chrome, Firefox, and Safari now support full WebGPU specification',
        'Performance benchmarks show 10x improvement over WebGL for compute shaders',
        'New frameworks enable running LLMs locally with near-native speeds'
      ],
      source: 'W3C',
      publishedAt: new Date(yesterdayStart.getTime() + 16 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '8',
      title: 'LLVM 18 Introduces Revolutionary Auto-Vectorization Engine',
      url: 'https://example.com',
      category: 'DevTools',
      summary: 'Compiler optimizations achieve 300% performance gains for scientific computing workloads.',
      keyInsights: [
        'ML-guided optimization profiles identify hot paths automatically',
        'Cross-platform SIMD abstractions eliminate architecture-specific code',
        'Backward compatible with existing C/C++ codebases'
      ],
      source: 'LLVM Blog',
      publishedAt: new Date(yesterdayStart.getTime() + 18 * 60 * 60 * 1000).toISOString()
    }
  ];
};

const CategoryIcon = ({ category }) => {
  const icons = {
    AI: Cpu,
    DevTools: Code,
    Research: FlaskConical,
    General: TrendingUp
  };
  const Icon = icons[category] || TrendingUp;
  return <Icon className="w-3.5 h-3.5" />;
};

const NewsCard = ({ item, featured = false }) => {
  const categoryColors = {
    AI: 'from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-300',
    DevTools: 'from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-300',
    Research: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-300',
    General: 'from-amber-500/20 to-amber-600/5 border-amber-500/30 text-amber-300'
  };

  const categoryBadgeColors = {
    AI: 'bg-purple-500/10 text-purple-300 ring-1 ring-purple-500/20',
    DevTools: 'bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/20',
    Research: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20',
    General: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20'
  };

  return (
    <article className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:scale-[1.01] ${
      featured 
        ? 'bg-gradient-to-br ' + categoryColors[item.category] + ' p-8'
        : 'bg-zinc-950/50 border-zinc-800/50 backdrop-blur-sm hover:bg-zinc-900/50 hover:border-zinc-700/50 p-6'
    }`}>
      {/* Ambient glow effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl ${
        item.category === 'AI' ? 'bg-purple-500/5' :
        item.category === 'DevTools' ? 'bg-blue-500/5' :
        item.category === 'Research' ? 'bg-emerald-500/5' : 'bg-amber-500/5'
      }`} />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${categoryBadgeColors[item.category]}`}>
            <CategoryIcon category={item.category} />
            <span>{item.category}</span>
          </div>
          
          {item.trending && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20 text-xs font-medium">
              <Flame className="w-3 h-3" />
              Trending
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className={`font-semibold leading-tight mb-3 group-hover:text-white transition-colors ${
          featured ? 'text-2xl text-white' : 'text-lg text-zinc-100'
        }`}>
          {item.title}
        </h3>

        {/* Summary */}
        <p className={`leading-relaxed mb-5 ${
          featured ? 'text-zinc-300 text-base' : 'text-zinc-400 text-sm'
        }`}>
          {item.summary}
        </p>

        {/* Key Insights */}
        <div className="space-y-2.5 mb-6">
          {item.keyInsights.map((insight, idx) => (
            <div key={idx} className="flex items-start gap-3 group/insight">
              <div className="mt-1.5">
                <Sparkles className="w-3.5 h-3.5 text-zinc-600 group-hover/insight:text-zinc-400 transition-colors" />
              </div>
              <p className={`leading-relaxed ${
                featured ? 'text-zinc-400 text-sm' : 'text-zinc-500 text-xs'
              }`}>
                {insight}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
          <div className="flex items-center gap-3">
            <span className={`font-medium ${featured ? 'text-zinc-400' : 'text-zinc-600'} text-sm`}>
              {item.source}
            </span>
          </div>
          
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all text-sm font-medium"
          >
            Read more
            <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </article>
  );
};

const TimeSection = ({ title, items, featured = false }) => {
  if (items.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3 text-zinc-500">
          <Clock className="w-5 h-5" />
          <h2 className="text-xl font-semibold">{title}</h2>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
      </div>
      
      <div className={featured ? "grid gap-6" : "grid gap-5 md:grid-cols-2"}>
        {items.map((item, idx) => (
          <NewsCard key={item.id} item={item} featured={featured && idx === 0} />
        ))}
      </div>
    </section>
  );
};

export default function TechPulse() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const newsItems = useMemo(() => generateMockData(), []);

  const categories = [
    { name: 'All', icon: Sparkles },
    { name: 'AI', icon: Cpu },
    { name: 'DevTools', icon: Code },
    { name: 'Research', icon: FlaskConical },
    { name: 'General', icon: TrendingUp }
  ];

  const filteredItems = useMemo(() => {
    return selectedCategory === 'All'
      ? newsItems
      : newsItems.filter(item => item.category === selectedCategory);
  }, [newsItems, selectedCategory]);

  const groupedByTime = useMemo(() => {
    const now = new Date();
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000);

    return {
      lastTwoHours: filteredItems.filter(item => new Date(item.publishedAt) >= twoHoursAgo),
      today: filteredItems.filter(item => {
        const date = new Date(item.publishedAt);
        return date >= todayStart && date < twoHoursAgo;
      }),
      yesterday: filteredItems.filter(item => {
        const date = new Date(item.publishedAt);
        return date >= yesterdayStart && date < todayStart;
      })
    };
  }, [filteredItems]);

  return (
    <div className="min-h-screen bg-black">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-50" />
                <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                  TechPulse
                </h1>
                <p className="text-zinc-500 text-sm mt-0.5">Intelligence for developers</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800/50 text-sm text-zinc-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live • Updates every 2h
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-white text-black'
                      : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200 border border-zinc-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <main className="relative max-w-7xl mx-auto px-6 py-12">
        <TimeSection 
          title="Breaking Now" 
          items={groupedByTime.lastTwoHours} 
          featured={true}
        />
        <TimeSection 
          title="Earlier Today" 
          items={groupedByTime.today}
        />
        <TimeSection 
          title="Yesterday" 
          items={groupedByTime.yesterday}
        />

        {filteredItems.length === 0 && (
          <div className="text-center py-32">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-zinc-900/50 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-zinc-600" />
            </div>
            <p className="text-zinc-500 text-lg">No articles in this category yet</p>
            <p className="text-zinc-700 text-sm mt-2">Check back soon for updates</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative border-t border-zinc-900 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-zinc-400 text-sm">
                  Built with Next.js, Tailwind & Claude AI
                </p>
                <p className="text-zinc-600 text-xs mt-0.5">
                  Powered by RSS feeds and LLM summarization
                </p>
              </div>
            </div>
            
            <div className="text-zinc-600 text-sm">
              © 2025 TechPulse • All rights reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}