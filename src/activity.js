import { extractSearchTerms } from './expressions.js'

export const ACTIVITY_STORAGE_KEY = 'nyamnyam:learning-activity:v1'
const MAX_ACTIVITY_RECORDS = 1000
const DUPLICATE_WINDOW_MS = 2500

function getStorage() {
  try { return globalThis.localStorage } catch { return null }
}

export function readActivity() {
  try {
    const storage = getStorage()
    const parsed = storage ? JSON.parse(storage.getItem(ACTIVITY_STORAGE_KEY) || '[]') : []
    return Array.isArray(parsed) ? parsed.filter((item) => item && ['view', 'search'].includes(item.action) && Number.isFinite(item.timestamp)) : []
  } catch {
    return []
  }
}

export function recordActivity({ action, value, expressionType = '', topics = [], timestamp = Date.now() }) {
  if (!['view', 'search'].includes(action) || !String(value || '').trim()) return false
  const storage = getStorage()
  if (!storage) return false
  const cleanValue = String(value).trim().slice(0, 160)
  const cleanTopics = [...new Set((Array.isArray(topics) ? topics : [topics]).filter(Boolean).map(String))].slice(0, 8)
  const keywords = action === 'search' ? extractSearchTerms(cleanValue).slice(0, 12) : []
  const records = readActivity()
  const previous = records.at(-1)
  const duplicate = previous && previous.action === action && previous.value.toLocaleLowerCase('ko') === cleanValue.toLocaleLowerCase('ko') && JSON.stringify(previous.topics || []) === JSON.stringify(cleanTopics) && timestamp - previous.timestamp < DUPLICATE_WINDOW_MS
  if (duplicate) return false
  records.push({ timestamp, action, value: cleanValue, expressionType: String(expressionType || ''), topics: cleanTopics, keywords })
  try {
    storage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(records.slice(-MAX_ACTIVITY_RECORDS)))
    return true
  } catch {
    return false
  }
}

export function clearActivity() {
  try {
    getStorage()?.removeItem(ACTIVITY_STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

function periodStart(period, date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  if (period === 'week') {
    const dayFromMonday = (start.getDay() + 6) % 7
    start.setDate(start.getDate() - dayFromMonday)
  } else if (period === 'month') {
    start.setDate(1)
  }
  return start.getTime()
}

export function summarizeActivity(period = 'day', now = Date.now()) {
  const start = periodStart(period, new Date(now))
  const records = readActivity().filter((item) => item.timestamp >= start && item.timestamp <= now)
  const views = records.filter((item) => item.action === 'view')
  const searches = records.filter((item) => item.action === 'search')
  const topics = new Map()
  const keywords = new Map()
  for (const item of searches) {
    for (const tag of item.topics || []) topics.set(tag, (topics.get(tag) || 0) + 1)
    for (const word of item.keywords || extractSearchTerms(item.value)) keywords.set(word, (keywords.get(word) || 0) + 1)
  }
  const top = (map) => [...map].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko')).slice(0, 5).map(([label, count]) => ({ label, count }))
  return {
    viewCount: views.length,
    searchCount: searches.length,
    topics: top(topics),
    keywords: top(keywords),
    recent: [...records].sort((a, b) => b.timestamp - a.timestamp).slice(0, 8),
  }
}
