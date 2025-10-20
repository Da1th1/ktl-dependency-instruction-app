import { useFormContext } from 'react-hook-form'
import { Wrench } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormTextarea } from './FormTextarea'
import { FormData } from '../types/form'

/**
 * Technical information section
 * Captures equipment, materials, safety, and quality requirements
 */
export function TechnicalInfoSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormData>()

  return (
    <FormSection
      title="Technical Information"
      description="Equipment, materials, safety considerations, and quality standards"
      icon={<Wrench className="w-6 h-6" />}
    >
      <div className="space-y-5">
        <FormTextarea
          label="Equipment Required"
          {...register('technicalInfo.equipmentRequired')}
          error={errors.technicalInfo?.equipmentRequired?.message}
          placeholder="List all equipment needed (e.g., cranes, excavators, welding machines)..."
          rows={3}
        />

        <FormTextarea
          label="Materials Required"
          {...register('technicalInfo.materialsRequired')}
          error={errors.technicalInfo?.materialsRequired?.message}
          placeholder="List all materials needed (e.g., steel beams, concrete, fasteners)..."
          rows={3}
        />

        <FormTextarea
          label="Special Requirements"
          {...register('technicalInfo.specialRequirements')}
          error={errors.technicalInfo?.specialRequirements?.message}
          placeholder="Any special requirements, certifications, or permits needed..."
          helperText="Include certifications, permits, or special conditions"
          rows={3}
        />

        <FormTextarea
          label="Safety Considerations"
          required
          {...register('technicalInfo.safetyConsiderations', {
            required: 'Safety considerations are required',
            minLength: {
              value: 10,
              message: 'Please provide adequate safety information',
            },
          })}
          error={errors.technicalInfo?.safetyConsiderations?.message}
          placeholder="Describe safety protocols, PPE requirements, hazards, etc..."
          rows={4}
        />

        <FormTextarea
          label="Quality Standards"
          required
          {...register('technicalInfo.qualityStandards', {
            required: 'Quality standards are required',
          })}
          error={errors.technicalInfo?.qualityStandards?.message}
          placeholder="Specify quality standards, inspection requirements, acceptance criteria..."
          rows={3}
        />
      </div>
    </FormSection>
  )
}

