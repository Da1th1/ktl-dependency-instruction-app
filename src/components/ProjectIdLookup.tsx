/**
 * Project ID Lookup Component
 * Allows users to enter a Project ID and auto-populate form fields
 */
import { useState } from 'react'
import { Search, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

interface ProjectIdLookupProps {
  onLookupSuccess: (projectData: any) => void
  onLookupError: (error: string) => void
  isLoading?: boolean
}

export function ProjectIdLookup({
  onLookupSuccess,
  onLookupError,
  isLoading = false,
}: ProjectIdLookupProps) {
  const [projectId, setProjectId] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleLookup = async () => {
    if (!projectId.trim()) {
      setStatus('error')
      setMessage('Please enter a Project ID')
      onLookupError('Please enter a Project ID')
      return
    }

    setStatus('idle')
    setMessage('')

    try {
      // This will be replaced with actual API call via React Query hook
      const response = await fetch(
        `${(import.meta as any).env?.VITE_API_URL || 'http://localhost:3000'}/api/projects/${projectId.trim()}`
      )

      const data = await response.json()

      if (data.success && data.project) {
        setStatus('success')
        setMessage('Project information loaded successfully')
        onLookupSuccess(data.project)

        // Clear success message after 3 seconds
        setTimeout(() => {
          setStatus('idle')
          setMessage('')
        }, 3000)
      } else {
        setStatus('error')
        setMessage(data.error?.message || 'Project not found. Please verify Project ID.')
        onLookupError(data.error?.message || 'Project not found')
      }
    } catch (error: any) {
      console.error('Project lookup error:', error)
      setStatus('error')
      setMessage('Failed to lookup project. Please try again.')
      onLookupError('Failed to lookup project')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleLookup()
    }
  }

  return (
    <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Project ID Lookup
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter Project ID (e.g., PROJ-001)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          disabled={isLoading}
          aria-label="Project ID"
        />
        <button
          type="button"
          onClick={handleLookup}
          disabled={isLoading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
          aria-label="Look up site"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Looking up...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Lookup
            </>
          )}
        </button>
      </div>

      {/* Status message */}
      {status !== 'idle' && (
        <div
          className={`mt-2 flex items-center gap-2 text-sm ${
            status === 'success' ? 'text-green-700' : 'text-red-700'
          }`}
          role="alert"
        >
          {status === 'success' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span>{message}</span>
        </div>
      )}
    </div>
  )
}

export default ProjectIdLookup

