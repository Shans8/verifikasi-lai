// Format number to IDR currency
export function formatCurrency(value: string | number): string {
  const numValue = typeof value === 'string' ? parseFloat(value.replace(/[^\d]/g, '')) : value
  if (isNaN(numValue)) return 'IDR 0'
  return `IDR ${numValue.toLocaleString('id-ID')}`
}

// Parse currency string to number
export function parseCurrency(value: string): number {
  return parseFloat(value.replace(/[^\d]/g, '')) || 0
}

// Format number with thousand separators
export function formatNumber(value: string): string {
  const numValue = parseFloat(value.replace(/[^\d]/g, ''))
  if (isNaN(numValue)) return ''
  return numValue.toLocaleString('id-ID')
}

// Parse formatted number to plain number
export function parseNumber(value: string): string {
  return value.replace(/[^\d]/g, '')
}

// Format date from YYYY-MM-DD to DD/MM/YYYY
export function formatDateDisplay(dateString: string): string {
  if (!dateString) return ''
  const [year, month, day] = dateString.split('-')
  return `${day}/${month}/${year}`
}

// Parse DD/MM/YYYY to YYYY-MM-DD
export function parseDateToInput(dateString: string): string {
  if (!dateString) return ''
  const [day, month, year] = dateString.split('/')
  return `${year}-${month}-${day}`
}

// Validate date format DD/MM/YYYY
export function isValidDate(dateString: string): boolean {
  const regex = /^\d{2}\/\d{2}\/\d{4}$/
  if (!regex.test(dateString)) return false
  
  const [day, month, year] = dateString.split('/').map(Number)
  const date = new Date(year, month - 1, day)
  
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}
