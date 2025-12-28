export interface NewsItem {
  id: string
  title: string
  url: string
  category: 'AI' | 'DevTools' | 'Research' | 'General'
  summary: string
  keyInsights: string[]
  source: string
  publishedAt: string
}

export function generateMockData(): NewsItem[] {
  const now = new Date()
  const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000)
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000)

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
  ]
}