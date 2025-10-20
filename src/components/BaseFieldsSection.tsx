/**
 * Base Fields Section
 * Always visible fields for all dependency types
 */
import { useFormContext } from 'react-hook-form'
import { ClipboardList } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormSelect } from './FormSelect'
import { FormTextarea } from './FormTextarea'
import { FormData } from '../types/form'

export function BaseFieldsSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormData>()

  return (
    <FormSection
      title="Dependency Details"
      description="Core information about this dependency"
      icon={<ClipboardList className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Dependency Status"
          required
          {...register('dependencyStatus', {
            required: 'Dependency status is required',
          })}
          error={errors.dependencyStatus?.message as string}
          options={[
            { value: 'Pending', label: 'Pending' },
            { value: 'In Progress', label: 'In Progress' },
            { value: 'Complete', label: 'Complete' },
            { value: 'Not Required', label: 'Not Required' },
          ]}
        />

        <FormInput
          label="Owner"
          required
          {...register('owner', {
            required: 'Owner is required',
          })}
          error={errors.owner?.message as string}
          placeholder="e.g., John Smith"
        />

        <FormInput
          label="Target Completion Date"
          type="date"
          required
          {...register('targetCompletionDate', {
            required: 'Target completion date is required',
          })}
          error={errors.targetCompletionDate?.message as string}
        />

        <div className="md:col-span-2">
          <FormTextarea
            label="Comments / Notes"
            {...register('comments')}
            placeholder="Add any additional comments or notes..."
            rows={3}
          />
        </div>
      </div>
    </FormSection>
  )
}

export default BaseFieldsSection

