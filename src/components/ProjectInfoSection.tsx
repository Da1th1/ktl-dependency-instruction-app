import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Building2, Search, AlertCircle, CheckCircle2 } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormData } from '../types/form'
import { lookupAndPopulateForm } from '../services/site-lookup'

/**
 * Project information section of the form
 * Captures basic project and contact details
 */
export function ProjectInfoSection() {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FormData>()

  const [siteId, setSiteId] = useState('')
  const [isLookingUp, setIsLookingUp] = useState(false)
  const [lookupStatus, setLookupStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [lookupMessage, setLookupMessage] = useState('')

  const handleSiteLookup = async () => {
    if (!siteId.trim()) {
      setLookupStatus('error')
      setLookupMessage('Please enter a Site ID')
      return
    }

    setIsLookingUp(true)
    setLookupStatus('idle')
    setLookupMessage('')

    const result = await lookupAndPopulateForm(siteId, setValue)

    setIsLookingUp(false)

    if (result.found) {
      setLookupStatus('success')
      setLookupMessage('Site information loaded successfully')
      setTimeout(() => {
        setLookupStatus('idle')
        setLookupMessage('')
      }, 3000)
    } else {
      setLookupStatus('error')
      setLookupMessage(result.error || 'Site not found. Please verify Site ID.')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSiteLookup()
    }
  }

  return (
    <FormSection
      title="Project Information"
      description="Enter Site ID to auto-populate or fill in manually"
      icon={<Building2 className="w-6 h-6" />}
      required
    >
      {/* Site ID Lookup */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Site ID Lookup
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={siteId}
            onChange={(e) => setSiteId(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter Site ID (e.g., SITE-001)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isLookingUp}
          />
          <button
            type="button"
            onClick={handleSiteLookup}
            disabled={isLookingUp}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLookingUp ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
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
        
        {/* Lookup status message */}
        {lookupStatus !== 'idle' && (
          <div className={`mt-2 flex items-center gap-2 text-sm ${
            lookupStatus === 'success' ? 'text-green-700' : 'text-red-700'
          }`}>
            {lookupStatus === 'success' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>{lookupMessage}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Project Name"
          required
          {...register('projectInfo.projectName', {
            required: 'Project name is required',
          })}
          error={errors.projectInfo?.projectName?.message}
          placeholder="e.g., Highway 101 Bridge Construction"
        />

        <FormInput
          label="Project Number"
          required
          {...register('projectInfo.projectNumber', {
            required: 'Project number is required',
          })}
          error={errors.projectInfo?.projectNumber?.message}
          placeholder="e.g., KTL-2025-001"
        />

        <FormInput
          label="Location"
          required
          {...register('projectInfo.location', {
            required: 'Location is required',
          })}
          error={errors.projectInfo?.location?.message}
          placeholder="e.g., San Francisco, CA"
          className="md:col-span-2"
        />

        <FormInput
          label="Contractor Name"
          required
          {...register('projectInfo.contractorName', {
            required: 'Contractor name is required',
          })}
          error={errors.projectInfo?.contractorName?.message}
          placeholder="e.g., ABC Construction Inc."
        />

        <FormInput
          label="Contact Person"
          required
          {...register('projectInfo.contactPerson', {
            required: 'Contact person is required',
          })}
          error={errors.projectInfo?.contactPerson?.message}
          placeholder="e.g., John Smith"
        />

        <FormInput
          label="Contact Phone"
          type="tel"
          required
          {...register('projectInfo.contactPhone', {
            required: 'Contact phone is required',
            pattern: {
              value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
              message: 'Invalid phone number format',
            },
          })}
          error={errors.projectInfo?.contactPhone?.message}
          placeholder="e.g., (555) 123-4567"
        />

        <FormInput
          label="Contact Email"
          type="email"
          required
          {...register('projectInfo.contactEmail', {
            required: 'Contact email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
          error={errors.projectInfo?.contactEmail?.message}
          placeholder="e.g., john.smith@abc.com"
        />
      </div>
    </FormSection>
  )
}

