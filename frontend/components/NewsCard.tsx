import React from 'react'
import { ExternalLink, Cpu, Code, FlaskConical, TrendingUp } from 'lucide-react'

interface NewsItem {
  id: string
  title: string
  url: string
  category: 'AI' | 'DevTools' | 'Research' | 'General'
  summary: string
  keyInsights: string[]
  source: string
  publishedAt: string
}

interface NewsCardProps {
  item: NewsItem
}

const CategoryIcon = ({ category }: { category: string }) => {
  const icons = {
    AI: Cpu,
    DevTools: Code,
    Research: FlaskConical,
    General: TrendingUp
  }
  const Icon = icons[category as keyof typeof icons] || TrendingUp
  return <Icon className="w-4 h-4" />
}

export default function NewsCard({ item }: NewsCardProps) {
  const categoryColors = {
    AI: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    DevTools: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Research: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    General: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  }

  return (
    <article className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900/80 hover:border-zinc-700 transition-all duration-200">
      <div className="flex items-start gap-4">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium ${categoryColors[item.category]}`}>
          <CategoryIcon category={item.category} />
          {item.category}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-zinc-100 mt-4 leading-snug group-hover:text-white transition-colors">
        {item.title}
      </h3>

      <p className="text-zinc-400 mt-3 leading-relaxed">
        {item.summary}
      </p>

      <div className="mt-5 space-y-2.5">
        {item.keyInsights.map((insight, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2 flex-shrink-0" />
            <p className="text-sm text-zinc-500 leading-relaxed">{insight}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
        <span className="text-sm text-zinc-600">{item.source}</span>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          Read full article
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </article>
  )
}