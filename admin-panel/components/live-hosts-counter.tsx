"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"

export function LiveHostsCounter({ initialValue = 0 }: { initialValue?: number }) {
  const [hosts, setHosts] = useState(initialValue)

  useEffect(() => {
    // In a real app this would subscribe to Firestore realtime updates
    // const unsubscribe = onSnapshot(query(collection(db, 'hosts'), where('is_online', '==', true)), (snapshot) => {
    //   setHosts(snapshot.size);
    // });

    // For preview: randomly fluctuate the count slightly to simulate realtime action
    const interval = setInterval(() => {
      setHosts(prev => {
        const change = Math.floor(Math.random() * 3) - 1 // -1, 0, or +1
        return Math.max(0, prev + change)
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-[6px] text-[12px] text-green-500 font-semibold tracking-wide">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
      </span>
      {hosts} Hosts Online
    </div>
  )
}
