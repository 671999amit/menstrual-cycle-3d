import type { NotificationRecord } from '../../types'
import { mockStorage } from '../supabase/client'

const STORAGE_KEY = 'cycle-notifications'

export const notificationService = {
  async list(): Promise<NotificationRecord[]> {
    return mockStorage.get<NotificationRecord[]>(STORAGE_KEY, [])
  },

  async add(notification: NotificationRecord): Promise<NotificationRecord> {
    const next = [...(await this.list()), notification]
    mockStorage.set(STORAGE_KEY, next)
    return notification
  },
}
