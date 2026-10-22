import { storage } from './storageService'
import { PortfolioItem } from '../types/database.types'

export const portfolioService = {
  getStudentPortfolio(studentId: string): PortfolioItem[] {
    return storage.getPortfolio().filter((item) => item.user_id === studentId)
  },

  addPortfolioItem(item: Omit<PortfolioItem, 'id' | 'created_at'>): PortfolioItem {
    const all = storage.getPortfolio()
    const newItem: PortfolioItem = {
      ...item,
      id: `port-${Date.now()}`,
      created_at: new Date().toISOString()
    }
    all.unshift(newItem)
    storage.savePortfolio(all)
    return newItem
  }
}
