export interface OpenStatus {
  isOpen: boolean
  label: string
}

export function getOpenStatus(): OpenStatus {
  const now = new Date()

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    weekday: 'long',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const day = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const hour = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10)

  if (day === 'Thursday') {
    return { isOpen: false, label: 'Closed today — Back tomorrow' }
  }

  const isOpen = hour >= 16 && hour < 24
  return {
    isOpen,
    label: isOpen ? 'Open now · 4 PM – 12 AM' : 'Opens today at 4 PM',
  }
}
