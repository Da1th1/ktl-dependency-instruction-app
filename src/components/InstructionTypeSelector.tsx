/**
 * Instruction Type Selector Component
 * Dropdown to select the type of instruction - determines dynamic section
 */
import { useFormContext } from 'react-hook-form'
import { FileText } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormData, InstructionType } from '../types/form'

const INSTRUCTION_TYPES: { value: InstructionType; label: string; description: string }[] = [
  {
    value: 'dependency',
    label: 'Dependency Instruction',
    description: 'Dependencies between tasks and teams',
  },
  {
    value: 'technical',
    label: 'Technical Instruction',
    description: 'Technical requirements and specifications',
  },
  {
    value: 'safety',
    label: 'Safety Instruction',
    description: 'Safety procedures and requirements',
  },
  {
    value: 'quality',
    label: 'Quality Instruction',
    description: 'Quality standards and inspections',
  },
  {
    value: 'environmental',
    label: 'Environmental Instruction',
    description: 'Environmental controls and compliance',
  },
  {
    value: 'access',
    label: 'Access Instruction',
    description: 'Site access and logistics',
  },
]

export function InstructionTypeSelector() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<FormData>()

  const selectedType = watch('instructionType')

  return (
    <FormSection
      title="Instruction Type"
      description="Select the type of instruction to create"
      icon={<FileText className="w-6 h-6" />}
      required
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Type of Instruction <span className="text-red-500">*</span>
        </label>
        
        <select
          {...register('instructionType', {
            required: 'Please select an instruction type',
          })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
        >
          <option value="">-- Select Instruction Type --</option>
          {INSTRUCTION_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>

        {errors.instructionType && (
          <p className="text-sm text-red-600 flex items-center gap-1">
            {errors.instructionType.message}
          </p>
        )}

        {selectedType && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">
                {INSTRUCTION_TYPES.find((t) => t.value === selectedType)?.label}:
              </span>{' '}
              {INSTRUCTION_TYPES.find((t) => t.value === selectedType)?.description}
            </p>
          </div>
        )}
      </div>
    </FormSection>
  )
}

export default InstructionTypeSelector

