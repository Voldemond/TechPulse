import React from 'react'
import { Clock } from 'lucide-react'
import NewsCard from './NewsCard'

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

interface TimeSectionProps {
  title: string
  items: NewsItem[]
}

export default function TimeSection({ title, items }: TimeSectionProps) {
  if (items.length === 0) return null

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-5 h-5 text-zinc-600" />
        <h2 className="text-lg font-semibold text-zinc-400">{title}</h2>
        <div className="h-px flex-1 bg-zinc-800" />
      </div>
      <div className="space-y-4">
        {items.map(item => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}