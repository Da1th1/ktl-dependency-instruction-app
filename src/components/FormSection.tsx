import { ReactNode } from 'react'

interface FormSectionProps {
  title: string
  description?: string
  icon?: ReactNode
  children: ReactNode
  required?: boolean
}

/**
 * Reusable form section component with PowerApps-style design
 * Provides consistent styling and structure for form sections
 */
export function FormSection({
  title,
  description,
  icon,
  children,
  required = false,
}: FormSectionProps) {
  return (
    <section className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
        <div className="flex items-center gap-3">
          {icon && <div className="text-white">{icon}</div>}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              {title}
              {required && (
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded text-white">
                  Required
                </span>
              )}
            </h2>
            {description && <p className="text-primary-100 text-sm mt-1">{description}</p>}
          </div>
        </div>
      </div>

      {/* Section Content */}
      <div className="p-6 space-y-5">{children}</div>
    </section>
  )
}

