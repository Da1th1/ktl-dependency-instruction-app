/**
 * Project Information Section (Updated Structure)
 * Captures KTL project details with Project ID lookup integration
 */
import { useFormContext } from 'react-hook-form'
import { Building2 } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { ProjectIdLookup } from './ProjectIdLookup'
import { FormData } from '../types/form'
import { ProjectData } from '../services/api'

export function ProjectInfoSectionUpdated() {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FormData>()

  const handleLookupSuccess = (projectData: ProjectData) => {
    // Auto-populate form fields with project data
    if (projectData.projectName) {
      setValue('projectInfo.ktlProjectName', projectData.projectName, { shouldValidate: true })
    }
    if (projectData.sharepointFolder) {
      setValue('projectInfo.sharepointFolder', projectData.sharepointFolder, { shouldValidate: true })
    }
    if (projectData.siteType) {
      setValue('projectInfo.siteType', projectData.siteType, { shouldValidate: true })
    }
    if (projectData.siteAddress) {
      setValue('projectInfo.siteAddress', projectData.siteAddress, { shouldValidate: true })
    }
    if (projectData.sitePostCode) {
      setValue('projectInfo.sitePostCode', projectData.sitePostCode, { shouldValidate: true })
    }
    if (projectData.eastings) {
      setValue('projectInfo.eastings', projectData.eastings, { shouldValidate: true })
    }
    if (projectData.northings) {
      setValue('projectInfo.northings', projectData.northings, { shouldValidate: true })
    }
    
    // Store the project ID
    setValue('projectId', projectData.projectId, { shouldValidate: true })
  }

  const handleLookupError = (error: string) => {
    console.error('Project lookup failed:', error)
    // User can still fill in fields manually
  }

  return (
    <FormSection
      title="Project Information"
      description="Enter Project ID to auto-populate or fill in manually"
      icon={<Building2 className="w-6 h-6" />}
      required
    >
      {/* Project ID Lookup */}
      <ProjectIdLookup
        onLookupSuccess={handleLookupSuccess}
        onLookupError={handleLookupError}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="KTL Project Name"
          required
          {...register('projectInfo.ktlProjectName', {
            required: 'KTL Project Name is required',
          })}
          error={errors.projectInfo?.ktlProjectName?.message}
          placeholder="e.g., M25 Junction Upgrade"
          className="md:col-span-2"
        />

        <FormInput
          label="Sharepoint Folder"
          required
          {...register('projectInfo.sharepointFolder', {
            required: 'Sharepoint Folder is required',
          })}
          error={errors.projectInfo?.sharepointFolder?.message}
          placeholder="e.g., /sites/ktl/projects/M25"
          className="md:col-span-2"
        />

        <FormInput
          label="Site Type"
          required
          {...register('projectInfo.siteType', {
            required: 'Site Type is required',
          })}
          error={errors.projectInfo?.siteType?.message}
          placeholder="e.g., Highway, Bridge, Building"
        />

        <FormInput
          label="Site Post Code"
          required
          {...register('projectInfo.sitePostCode', {
            required: 'Site Post Code is required',
          })}
          error={errors.projectInfo?.sitePostCode?.message}
          placeholder="e.g., GU24 8HQ"
        />

        <FormInput
          label="Site Address"
          required
          {...register('projectInfo.siteAddress', {
            required: 'Site Address is required',
          })}
          error={errors.projectInfo?.siteAddress?.message}
          placeholder="e.g., M25 Junction 15, Surrey"
          className="md:col-span-2"
        />

        <FormInput
          label="Eastings"
          required
          {...register('projectInfo.eastings', {
            required: 'Eastings coordinate is required',
            pattern: {
              value: /^\d+(\.\d+)?$/,
              message: 'Eastings must be a valid number',
            },
          })}
          error={errors.projectInfo?.eastings?.message}
          placeholder="e.g., 501234"
        />

        <FormInput
          label="Northings"
          required
          {...register('projectInfo.northings', {
            required: 'Northings coordinate is required',
            pattern: {
              value: /^\d+(\.\d+)?$/,
              message: 'Northings must be a valid number',
            },
          })}
          error={errors.projectInfo?.northings?.message}
          placeholder="e.g., 156789"
        />
      </div>
    </FormSection>
  )
}

export default ProjectInfoSectionUpdated

