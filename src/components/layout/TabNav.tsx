type Tab = 'timer' | 'tasks' | 'stats'

interface TabNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'timer', label: 'Timer', icon: '⏱' },
  { id: 'tasks', label: 'Tasks', icon: '📋' },
  { id: 'stats', label: 'Stats', icon: '📊' },
]

export function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <nav className="flex border-b border-gray-100 dark:border-gray-800" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
            activeTab === tab.id
              ? 'border-red-500 text-red-500 dark:text-red-400'
              : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          }`}
        >
          <span className="mr-1.5" aria-hidden>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  )
}

export type { Tab }
