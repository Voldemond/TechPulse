export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-zinc-900 bg-black/50 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-lg animate-pulse" />
            <div>
              <div className="h-6 w-32 bg-zinc-800 rounded animate-pulse" />
              <div className="h-4 w-48 bg-zinc-900 rounded mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 animate-pulse">
            <div className="h-6 bg-zinc-800 rounded w-1/4 mb-4" />
            <div className="h-4 bg-zinc-900 rounded w-3/4 mb-2" />
            <div className="h-4 bg-zinc-900 rounded w-2/3" />
          </div>
        ))}
      </div>
    </div>
  )
}