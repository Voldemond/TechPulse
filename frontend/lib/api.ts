import { NewsItem } from './mockData'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export async function fetchNews(): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${API_URL}/api/news`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch news')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching news:', error)
    throw error
  }
}

export async function fetchNewsByCategory(category: string): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${API_URL}/api/news?category=${category}`, {
      cache: 'no-store',
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch news by category')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching news by category:', error)
    throw error
  }
}

export async function searchNews(query: string): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${API_URL}/api/news/search?q=${encodeURIComponent(query)}`, {
      cache: 'no-store',
    })
    
    if (!response.ok) {
      throw new Error('Failed to search news')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error searching news:', error)
    throw error
  }
}