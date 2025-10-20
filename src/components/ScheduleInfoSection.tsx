import { useFormContext } from 'react-hook-form'
import { Calendar } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormTextarea } from './FormTextarea'
import { FormData } from '../types/form'

/**
 * Schedule information section
 * Captures timeline and scheduling details
 */
export function ScheduleInfoSection() {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext<FormData>()

  const startDate = watch('scheduleInfo.startDate')

  return (
    <FormSection
      title="Schedule Information"
      description="Define the project timeline and critical milestones"
      icon={<Calendar className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Start Date"
          type="date"
          required
          {...register('scheduleInfo.startDate', {
            required: 'Start date is required',
          })}
          error={errors.scheduleInfo?.startDate?.message}
        />

        <FormInput
          label="End Date"
          type="date"
          required
          {...register('scheduleInfo.endDate', {
            required: 'End date is required',
            validate: (value) => {
              if (!startDate) return true
              return (
                new Date(value) >= new Date(startDate) ||
                'End date must be after start date'
              )
            },
          })}
          error={errors.scheduleInfo?.endDate?.message}
        />

        <div className="flex items-start gap-3 md:col-span-2">
          <input
            type="checkbox"
            id="criticalPath"
            {...register('scheduleInfo.criticalPath')}
            className="mt-1 w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500 cursor-pointer"
          />
          <div className="flex-1">
            <label
              htmlFor="criticalPath"
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              This is a Critical Path Item
            </label>
            <p className="text-sm text-gray-500 mt-0.5">
              Check this if any delay would impact the overall project timeline
            </p>
          </div>
        </div>

        <FormInput
          label="Buffer Days"
          type="number"
          {...register('scheduleInfo.bufferDays')}
          error={errors.scheduleInfo?.bufferDays?.message}
          placeholder="e.g., 3"
          helperText="Number of buffer days built into the schedule"
          min="0"
        />

        <FormTextarea
          label="Milestones"
          {...register('scheduleInfo.milestones')}
          error={errors.scheduleInfo?.milestones?.message}
          placeholder="List key milestones and dates..."
          helperText="Optional: Define important milestones within this dependency"
          className="md:col-span-2"
          rows={3}
        />
      </div>
    </FormSection>
  )
}

