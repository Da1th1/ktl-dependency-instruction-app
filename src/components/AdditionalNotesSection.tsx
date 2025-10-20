import { useFormContext } from 'react-hook-form'
import { FileText } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormTextarea } from './FormTextarea'
import { FormData } from '../types/form'

/**
 * Additional notes section for supplementary information
 */
export function AdditionalNotesSection() {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext<FormData>()

  const notesValue = watch('additionalNotes')

  return (
    <FormSection
      title="Additional Notes"
      description="Any other relevant information or special instructions"
      icon={<FileText className="w-6 h-6" />}
    >
      <FormTextarea
        label="Notes"
        {...register('additionalNotes')}
        error={errors.additionalNotes?.message}
        placeholder="Add any additional information, special instructions, or clarifications..."
        helperText="Optional: Include any details not covered in the sections above"
        rows={5}
        maxLength={2000}
        showCharCount
        value={notesValue || ''}
      />
    </FormSection>
  )
}

