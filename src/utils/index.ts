export const isValidDateFormat = (dateString) => {
  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/
  const match = dateString.match(regex)

  if (!match) return false

  const day = parseInt(match[1], 10)
  const month = parseInt(match[2], 10)
  const year = parseInt(match[3], 10)

  if (month < 1 || month > 12) return false
  if (day < 1 || day > 31) return false // Basic check, full validation for days in month is done by Date object
  if (year < 1900 || year > new Date().getFullYear()) return false

  // Check if date is valid (handles leap years, days in month, etc.)
  const date = new Date(year, month - 1, day)
  return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year
}

// Convert ISO date to dd/mm/yyyy for display
export function formatDateToDisplay(isoDate) {
  if (!isoDate) return ''
  const date = new Date(isoDate)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

// Convert dd/mm/yyyy to ISO date for storage
export function formatDateForStorage(displayDate) {
  if (!displayDate) return ''
  const [day, month, year] = displayDate.split('/')
  if (day && month && year) {
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
  }
  return ''
}

// Moved the calculateAge logic directly here to avoid dependency warnings.
// isValidDateFormat is a stable function reference, so it does not need to be in the dependency array.
export const calculateAndSetAge = (birthDateString, formatBefore = true) => {
  if (formatBefore) {
    birthDateString = formatDateToDisplay(birthDateString)
  }

  if (!birthDateString || !isValidDateFormat(birthDateString)) {
    return ''
  }

  const [day, month, year] = birthDateString.split('/')
  const birthDate = new Date(year, month - 1, day)
  const today = new Date()

  let years = today.getFullYear() - birthDate.getFullYear()
  let months = today.getMonth() - birthDate.getMonth()

  if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
    years--
    months = (months + 12) % 12 // Ensure months stay positive
  }

  // Adjust months if current day is before birth day in the same month
  if (today.getDate() < birthDate.getDate()) {
    months--
    if (months < 0) {
      months = 11
    }
  }

  if (years === 0) {
    return `${months} month${months !== 1 ? 's' : ''}`
  } else if (months === 0) {
    return `${years} year${years !== 1 ? 's' : ''}`
  } else {
    return `${years} year${years !== 1 ? 's' : ''}, ${months} month${months !== 1 ? 's' : ''}`
  }
}

export function createPageUrl(pageName: string) {
  return '/' + pageName.toLowerCase().replace(/ /g, '-')
}
