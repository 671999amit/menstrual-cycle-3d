import type { PartnerConnection } from '../types'
import { mockStorage } from './supabase/client'

const STORAGE_KEY = 'cycle-partner-connections'

export const partnerService = {
  async listConnections(): Promise<PartnerConnection[]> {
    return mockStorage.get<PartnerConnection[]>(STORAGE_KEY, [])
  },

  async createConnection(connection: PartnerConnection): Promise<PartnerConnection> {
    const existing = await this.listConnections()
    const next = [...existing, connection]
    mockStorage.set(STORAGE_KEY, next)
    return connection
  },
}
