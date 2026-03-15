import { useState } from 'react'

const ENGINES = [
  {
    name: 'Google',
    url: 'https://www.google.com/search?q=',
    label: 'G',
    color: '#4285F4',
  },
  {
    name: 'DuckDuckGo',
    url: 'https://duckduckgo.com/?q=',
    label: 'D',
    color: '#DE5833',
  },
  {
    name: 'Bing',
    url: 'https://www.bing.com/search?q=',
    label: 'B',
    color: '#008373',
  },
]

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [engineIdx, setEngineIdx] = useState(0)
  const engine = ENGINES[engineIdx]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    window.location.href = engine.url + encodeURIComponent(q)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 shadow-sm focus-within:ring-2 focus-within:ring-gray-300 dark:focus-within:ring-gray-600 transition-shadow">
        {/* Search icon */}
        <svg className="text-gray-400 flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${engine.name}…`}
          className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none"
          autoFocus
        />

        {/* Clear button */}
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 transition-colors flex-shrink-0"
            aria-label="Clear search"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Engine switcher */}
        <button
          type="button"
          onClick={() => setEngineIdx((i) => (i + 1) % ENGINES.length)}
          className="flex-shrink-0 w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center transition-opacity hover:opacity-70"
          style={{ color: engine.color }}
          title={`${engine.name} — click to switch`}
          aria-label={`Current engine: ${engine.name}`}
        >
          {engine.label}
        </button>
      </div>
    </form>
  )
}
