/**
 * Validation Indicator Component
 * Displays visual feedback for field completion status
 */
import { CheckCircle2, AlertCircle } from 'lucide-react'

interface ValidationIndicatorProps {
  isValid: boolean
  message?: string
  showOnlyWhenInvalid?: boolean
}

/**
 * Shows ✓ for valid fields, ⚠️ for invalid fields
 */
export function ValidationIndicator({
  isValid,
  message,
  showOnlyWhenInvalid = false,
}: ValidationIndicatorProps) {
  if (showOnlyWhenInvalid && isValid) {
    return null
  }

  return (
    <div
      className={`flex items-center gap-1.5 text-sm ${
        isValid ? 'text-green-600' : 'text-amber-600'
      }`}
      role="status"
      aria-live="polite"
    >
      {isValid ? (
        <>
          <CheckCircle2 className="w-4 h-4" />
          {message && <span>{message}</span>}
        </>
      ) : (
        <>
          <AlertCircle className="w-4 h-4" />
          {message && <span>{message}</span>}
        </>
      )}
    </div>
  )
}

export default ValidationIndicator

