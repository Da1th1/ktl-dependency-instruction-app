import { ReactNode } from 'react'

interface FormHeaderProps {
  icon: ReactNode
  title: string
  subtitle: string
}

/**
 * Main form header with branding and title
 */
export function FormHeader({ icon, title, subtitle }: FormHeaderProps) {
  return (
    <header className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">{subtitle}</p>
        </div>
      </div>
    </header>
  )
}

