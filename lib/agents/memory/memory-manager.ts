export interface MemoryEntry {
  id: string
  key: string
  value: unknown
  agentId: string
  timestamp: number
  ttl?: number
}

export class MemoryManager {
  private shortTermMemory: Map<string, MemoryEntry[]> = new Map()
  private longTermMemory: Map<string, MemoryEntry[]> = new Map()
  private sharedContext: Map<string, unknown> = new Map()

  storeShortTerm(agentId: string, key: string, value: unknown, ttl?: number): void {
    const entry: MemoryEntry = {
      id: `${agentId}-${Date.now()}`,
      key,
      value,
      agentId,
      timestamp: Date.now(),
      ttl,
    }

    if (!this.shortTermMemory.has(agentId)) {
      this.shortTermMemory.set(agentId, [])
    }

    const entries = this.shortTermMemory.get(agentId)!
    entries.push(entry)
    this.cleanupExpired(agentId)
  }

  storeLongTerm(agentId: string, key: string, value: unknown): void {
    const entry: MemoryEntry = {
      id: `${agentId}-${Date.now()}`,
      key,
      value,
      agentId,
      timestamp: Date.now(),
    }

    if (!this.longTermMemory.has(agentId)) {
      this.longTermMemory.set(agentId, [])
    }

    this.longTermMemory.get(agentId)!.push(entry)
  }

  retrieveShortTerm(agentId: string, key: string): unknown | null {
    const entries = this.shortTermMemory.get(agentId) || []
    const entry = entries.find((e) => e.key === key)
    return entry?.value || null
  }

  retrieveLongTerm(agentId: string, key: string): unknown | null {
    const entries = this.longTermMemory.get(agentId) || []
    const entry = entries.find((e) => e.key === key)
    return entry?.value || null
  }

  storeShared(key: string, value: unknown): void {
    this.sharedContext.set(key, value)
  }

  retrieveShared(key: string): unknown | null {
    return this.sharedContext.get(key) || null
  }

  getContextSnapshot(agentId: string): Record<string, unknown> {
    return {
      shortTerm: Object.fromEntries((this.shortTermMemory.get(agentId) || []).map((e) => [e.key, e.value])),
      longTerm: Object.fromEntries((this.longTermMemory.get(agentId) || []).map((e) => [e.key, e.value])),
      shared: Object.fromEntries(this.sharedContext),
    }
  }

  private cleanupExpired(agentId: string): void {
    const entries = this.shortTermMemory.get(agentId) || []
    const now = Date.now()

    const active = entries.filter((entry) => {
      if (!entry.ttl) return true
      return entry.timestamp + entry.ttl > now
    })

    this.shortTermMemory.set(agentId, active)
  }
}
