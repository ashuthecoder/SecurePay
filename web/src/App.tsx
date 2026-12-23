import { useEffect, useState } from 'react'
import { getStatus } from './api'

type Connection = 'checking' | 'up' | 'down'

const messages: Record<Connection, string> = {
  checking: 'Checking the API...',
  up: 'API is running',
  down: 'API is not reachable',
}

export function App() {
  const [connection, setConnection] = useState<Connection>('checking')

  useEffect(() => {
    const controller = new AbortController()
    getStatus(controller.signal)
      .then((result) => setConnection(result.status === 'up' ? 'up' : 'down'))
      .catch(() => {
        if (!controller.signal.aborted) {
          setConnection('down')
        }
      })
    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>SecurePay</h1>
      <p>Test payments with Stripe. This project is in progress.</p>
      <p role="status" className={connection}>
        {messages[connection]}
      </p>
    </main>
  )
}
