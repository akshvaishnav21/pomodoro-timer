import { useState, useEffect } from 'react'

function getGreeting(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 17) return 'Good afternoon'
  if (hour >= 17 && hour < 23) return 'Good evening'
  return 'Good night'
}

export function GreetingClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const greeting = getGreeting(now.getHours())

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="flex flex-col items-center gap-1 py-4">
      <p className="text-sm text-gray-400 dark:text-gray-500">{greeting}</p>
      <p className="text-6xl font-bold tabular-nums text-gray-900 dark:text-gray-50 tracking-tight">
        {time}
      </p>
      <p className="text-sm text-gray-400 dark:text-gray-500">{date}</p>
    </div>
  )
}
