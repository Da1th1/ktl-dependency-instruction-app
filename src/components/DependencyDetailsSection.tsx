import { useFormContext } from 'react-hook-form'
import { GitBranch } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormSelect } from './FormSelect'
import { FormTextarea } from './FormTextarea'
import { FormData } from '../types/form'

/**
 * Dependency details section
 * Captures specific dependency information
 */
export function DependencyDetailsSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormData>()

  const priorityOptions = [
    { value: '', label: 'Select Priority' },
    { value: 'High', label: 'High - Critical Path' },
    { value: 'Medium', label: 'Medium - Important' },
    { value: 'Low', label: 'Low - Nice to Have' },
  ]

  return (
    <FormSection
      title="Dependency Details"
      description="Specify the dependency requirements and constraints"
      icon={<GitBranch className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Dependency Type"
          required
          {...register('dependencyDetails.dependencyType', {
            required: 'Dependency type is required',
          })}
          error={errors.dependencyDetails?.dependencyType?.message}
          placeholder="e.g., Equipment Installation, Material Delivery"
        />

        <FormSelect
          label="Priority"
          required
          options={priorityOptions}
          {...register('dependencyDetails.priority', {
            required: 'Priority is required',
            validate: (value) => value !== '' || 'Please select a priority',
          })}
          error={errors.dependencyDetails?.priority?.message}
        />

        <FormTextarea
          label="Description"
          required
          {...register('dependencyDetails.description', {
            required: 'Description is required',
            minLength: {
              value: 20,
              message: 'Description must be at least 20 characters',
            },
          })}
          error={errors.dependencyDetails?.description?.message}
          placeholder="Provide a detailed description of the dependency..."
          className="md:col-span-2"
          rows={4}
        />

        <FormInput
          label="Required By"
          required
          {...register('dependencyDetails.requiredBy', {
            required: 'Required by field is required',
          })}
          error={errors.dependencyDetails?.requiredBy?.message}
          placeholder="e.g., Structural Team, Electrical Contractor"
        />

        <FormInput
          label="Estimated Duration"
          required
          {...register('dependencyDetails.estimatedDuration', {
            required: 'Estimated duration is required',
          })}
          error={errors.dependencyDetails?.estimatedDuration?.message}
          placeholder="e.g., 2 weeks, 5 days"
        />

        <FormTextarea
          label="Dependencies"
          {...register('dependencyDetails.dependencies')}
          error={errors.dependencyDetails?.dependencies?.message}
          placeholder="List any related dependencies or prerequisites..."
          helperText="Optional: List other tasks or dependencies that must be completed first"
          className="md:col-span-2"
          rows={3}
        />
      </div>
    </FormSection>
  )
}

