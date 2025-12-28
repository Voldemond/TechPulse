import { Suspense } from 'react'
import NewsFeed from '../components/NewsFeed'
import LoadingSkeleton from '../components/LoadingSkeleton'

export default function HomePage() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <NewsFeed />
    </Suspense>
  )
}