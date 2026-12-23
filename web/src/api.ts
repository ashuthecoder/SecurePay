export interface ApiStatus {
  app: string
  status: string
}

export async function getStatus(signal?: AbortSignal): Promise<ApiStatus> {
  const response = await fetch('/api/status', { signal })
  if (!response.ok) {
    throw new Error(`Status check failed with HTTP ${response.status}`)
  }
  return (await response.json()) as ApiStatus
}
