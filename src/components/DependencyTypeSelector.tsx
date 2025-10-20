/**
 * Dependency Type Selector Component
 * Dropdown to select the type of dependency - determines dynamic section
 */
import { useFormContext } from 'react-hook-form'
import { FileText } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormData } from '../types/form'

const DEPENDENCY_TYPES = [
  { value: 'gdc-level-1', label: 'GDC Level 1', description: 'Foundation data and tower reference' },
  { value: 'gdc-level-2', label: 'GDC Level 2', description: 'Trial hole measurements and concrete type' },
  { value: 'gdc-level-3', label: 'GDC Level 3', description: 'Foundation redesign and reinforcement' },
  { value: 'trial-hole', label: 'Trial Hole', description: 'Trial hole excavation and surveys' },
  { value: 'trial-dig', label: 'Trial Dig', description: 'Excavation permits and scans' },
  { value: 'electrical', label: 'Electrical', description: 'DNO, metering, and certification' },
  { value: 'cooling', label: 'Cooling', description: 'HVAC and cooling systems' },
  { value: 'structural', label: 'Structural', description: 'Structural checks and certifications' },
  { value: 'acquisition-legal', label: 'Acquisition / Legal', description: 'Leases, access rights, and planning' },
  { value: 'health-safety', label: 'Health & Safety', description: 'H&S requirements and compliance' },
  { value: 'multi-operator', label: 'Multi-Operator', description: 'Shared site coordination' },
  { value: 'construction', label: 'Construction', description: 'Construction activities and coordination' },
  { value: 'operational', label: 'Operational', description: 'Operational requirements' },
]

export function DependencyTypeSelector() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<FormData>()

  const selectedType = watch('dependencyType')

  return (
    <FormSection
      title="Dependency Type"
      description="Select the type of dependency to manage"
      icon={<FileText className="w-6 h-6" />}
      required
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Type of Dependency <span className="text-red-500">*</span>
        </label>
        
        <select
          {...register('dependencyType', {
            required: 'Please select a dependency type',
          })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
        >
          <option value="">-- Select Dependency Type --</option>
          {DEPENDENCY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>

        {errors.dependencyType && (
          <p className="text-sm text-red-600 flex items-center gap-1">
            {errors.dependencyType.message as string}
          </p>
        )}

        {selectedType && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">
                {DEPENDENCY_TYPES.find((t) => t.value === selectedType)?.label}:
              </span>{' '}
              {DEPENDENCY_TYPES.find((t) => t.value === selectedType)?.description}
            </p>
          </div>
        )}
      </div>
    </FormSection>
  )
}

export default DependencyTypeSelector

