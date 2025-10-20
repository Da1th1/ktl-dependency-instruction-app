/**
 * Dynamic Instruction Section Component
 * Renders different fields based on selected instruction type
 */
import { useFormContext } from 'react-hook-form'
import { Settings, Wrench, Shield, CheckCircle, Leaf, Key } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormTextarea } from './FormTextarea'
import { FormSelect } from './FormSelect'
import { FormData } from '../types/form'

export function DynamicInstructionSection() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<FormData>()

  const instructionType = watch('instructionType')

  if (!instructionType) {
    return null // Don't show until type is selected
  }

  const renderDependencyFields = () => (
    <FormSection
      title="Dependency Details"
      description="Specify dependency requirements"
      icon={<Settings className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Dependency Type"
          required
          {...register('instructionDetails.dependencyType', {
            required: 'Dependency type is required',
          })}
          error={errors.instructionDetails?.dependencyType?.message as string}
          placeholder="e.g., Equipment Installation"
        />

        <FormSelect
          label="Priority"
          required
          {...register('instructionDetails.priority', {
            required: 'Priority is required',
          })}
          error={errors.instructionDetails?.priority?.message as string}
          options={[
            { value: 'High', label: 'High' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Low', label: 'Low' },
          ]}
        />

        <FormTextarea
          label="Description"
          required
          {...register('instructionDetails.description', {
            required: 'Description is required',
            minLength: {
              value: 20,
              message: 'Description must be at least 20 characters',
            },
          })}
          error={errors.instructionDetails?.description?.message as string}
          placeholder="Describe the dependency in detail..."
          className="md:col-span-2"
          rows={4}
        />

        <FormInput
          label="Required By"
          required
          {...register('instructionDetails.requiredBy', {
            required: 'Required by field is required',
          })}
          error={errors.instructionDetails?.requiredBy?.message as string}
          placeholder="e.g., Structural Team"
        />

        <FormInput
          label="Estimated Duration"
          required
          {...register('instructionDetails.estimatedDuration', {
            required: 'Estimated duration is required',
          })}
          error={errors.instructionDetails?.estimatedDuration?.message as string}
          placeholder="e.g., 2 weeks"
        />

        <FormTextarea
          label="Dependencies"
          {...register('instructionDetails.dependencies')}
          placeholder="List any dependencies..."
          className="md:col-span-2"
          rows={3}
        />
      </div>
    </FormSection>
  )

  const renderTechnicalFields = () => (
    <FormSection
      title="Technical Details"
      description="Specify technical requirements"
      icon={<Wrench className="w-6 h-6" />}
      required
    >
      <div className="space-y-5">
        <FormTextarea
          label="Equipment Required"
          required
          {...register('instructionDetails.equipmentRequired', {
            required: 'Equipment required is required',
          })}
          error={errors.instructionDetails?.equipmentRequired?.message as string}
          placeholder="List all equipment needed..."
          rows={3}
        />

        <FormTextarea
          label="Materials Required"
          required
          {...register('instructionDetails.materialsRequired', {
            required: 'Materials required is required',
          })}
          error={errors.instructionDetails?.materialsRequired?.message as string}
          placeholder="List all materials needed..."
          rows={3}
        />

        <FormTextarea
          label="Special Requirements"
          {...register('instructionDetails.specialRequirements')}
          placeholder="Any special requirements or certifications..."
          rows={2}
        />

        <FormTextarea
          label="Quality Standards"
          required
          {...register('instructionDetails.qualityStandards', {
            required: 'Quality standards are required',
          })}
          error={errors.instructionDetails?.qualityStandards?.message as string}
          placeholder="e.g., ISO 9001, BS EN standards..."
          rows={2}
        />
      </div>
    </FormSection>
  )

  const renderSafetyFields = () => (
    <FormSection
      title="Safety Details"
      description="Specify safety procedures and requirements"
      icon={<Shield className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Hazard Type"
          required
          {...register('instructionDetails.hazardType', {
            required: 'Hazard type is required',
          })}
          error={errors.instructionDetails?.hazardType?.message as string}
          placeholder="e.g., Working at Height"
        />

        <FormSelect
          label="Risk Level"
          required
          {...register('instructionDetails.riskLevel', {
            required: 'Risk level is required',
          })}
          error={errors.instructionDetails?.riskLevel?.message as string}
          options={[
            { value: 'Critical', label: 'Critical' },
            { value: 'High', label: 'High' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Low', label: 'Low' },
          ]}
        />

        <FormTextarea
          label="Control Measures"
          required
          {...register('instructionDetails.controlMeasures', {
            required: 'Control measures are required',
            minLength: {
              value: 20,
              message: 'Please provide detailed control measures',
            },
          })}
          error={errors.instructionDetails?.controlMeasures?.message as string}
          placeholder="Detail all control measures to be implemented..."
          className="md:col-span-2"
          rows={4}
        />

        <FormTextarea
          label="PPE Required"
          required
          {...register('instructionDetails.ppeRequired', {
            required: 'PPE requirements are required',
          })}
          error={errors.instructionDetails?.ppeRequired?.message as string}
          placeholder="e.g., Hard hat, safety harness, goggles..."
          rows={2}
        />

        <FormTextarea
          label="Emergency Procedures"
          required
          {...register('instructionDetails.emergencyProcedures', {
            required: 'Emergency procedures are required',
          })}
          error={errors.instructionDetails?.emergencyProcedures?.message as string}
          placeholder="Detail emergency response procedures..."
          rows={2}
        />
      </div>
    </FormSection>
  )

  const renderQualityFields = () => (
    <FormSection
      title="Quality Details"
      description="Specify quality standards and inspection requirements"
      icon={<CheckCircle className="w-6 h-6" />}
      required
    >
      <div className="space-y-5">
        <FormInput
          label="Quality Standard"
          required
          {...register('instructionDetails.qualityStandard', {
            required: 'Quality standard is required',
          })}
          error={errors.instructionDetails?.qualityStandard?.message as string}
          placeholder="e.g., ISO 9001, BS EN 1090"
        />

        <FormTextarea
          label="Inspection Requirements"
          required
          {...register('instructionDetails.inspectionRequirements', {
            required: 'Inspection requirements are required',
          })}
          error={errors.instructionDetails?.inspectionRequirements?.message as string}
          placeholder="Detail inspection procedures and frequency..."
          rows={3}
        />

        <FormTextarea
          label="Test Methods"
          required
          {...register('instructionDetails.testMethods', {
            required: 'Test methods are required',
          })}
          error={errors.instructionDetails?.testMethods?.message as string}
          placeholder="Specify all testing methods to be used..."
          rows={3}
        />

        <FormTextarea
          label="Acceptance Criteria"
          required
          {...register('instructionDetails.acceptanceCriteria', {
            required: 'Acceptance criteria are required',
          })}
          error={errors.instructionDetails?.acceptanceCriteria?.message as string}
          placeholder="Define pass/fail criteria..."
          rows={3}
        />

        <FormTextarea
          label="Documentation Required"
          {...register('instructionDetails.documentationRequired')}
          placeholder="List all required documentation..."
          rows={2}
        />
      </div>
    </FormSection>
  )

  const renderEnvironmentalFields = () => (
    <FormSection
      title="Environmental Details"
      description="Specify environmental controls and compliance"
      icon={<Leaf className="w-6 h-6" />}
      required
    >
      <div className="space-y-5">
        <FormInput
          label="Environmental Aspect"
          required
          {...register('instructionDetails.environmentalAspect', {
            required: 'Environmental aspect is required',
          })}
          error={errors.instructionDetails?.environmentalAspect?.message as string}
          placeholder="e.g., Noise, Dust, Waste"
        />

        <FormTextarea
          label="Control Measures"
          required
          {...register('instructionDetails.environmentalControls', {
            required: 'Environmental controls are required',
          })}
          error={errors.instructionDetails?.environmentalControls?.message as string}
          placeholder="Detail environmental control measures..."
          rows={4}
        />

        <FormTextarea
          label="Compliance Requirements"
          required
          {...register('instructionDetails.complianceRequirements', {
            required: 'Compliance requirements are required',
          })}
          error={errors.instructionDetails?.complianceRequirements?.message as string}
          placeholder="List relevant regulations and permits..."
          rows={3}
        />

        <FormTextarea
          label="Monitoring & Reporting"
          {...register('instructionDetails.monitoringReporting')}
          placeholder="Describe monitoring procedures and reporting requirements..."
          rows={3}
        />
      </div>
    </FormSection>
  )

  const renderAccessFields = () => (
    <FormSection
      title="Access Details"
      description="Specify site access and logistics requirements"
      icon={<Key className="w-6 h-6" />}
      required
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Access Type"
          required
          {...register('instructionDetails.accessType', {
            required: 'Access type is required',
          })}
          error={errors.instructionDetails?.accessType?.message as string}
          placeholder="e.g., Pedestrian, Vehicle, Crane"
        />

        <FormInput
          label="Access Route"
          required
          {...register('instructionDetails.accessRoute', {
            required: 'Access route is required',
          })}
          error={errors.instructionDetails?.accessRoute?.message as string}
          placeholder="Describe the access route"
        />

        <FormTextarea
          label="Restrictions & Requirements"
          required
          {...register('instructionDetails.accessRestrictions', {
            required: 'Access restrictions are required',
          })}
          error={errors.instructionDetails?.accessRestrictions?.message as string}
          placeholder="List any restrictions, permits, or special requirements..."
          className="md:col-span-2"
          rows={3}
        />

        <FormInput
          label="Contact for Access"
          {...register('instructionDetails.accessContact')}
          placeholder="Name and phone number"
        />

        <FormInput
          label="Access Hours"
          {...register('instructionDetails.accessHours')}
          placeholder="e.g., 7:00 AM - 5:00 PM"
        />

        <FormTextarea
          label="Logistics & Parking"
          {...register('instructionDetails.logisticsParking')}
          placeholder="Parking locations, delivery times, etc..."
          className="md:col-span-2"
          rows={2}
        />
      </div>
    </FormSection>
  )

  // Render appropriate fields based on instruction type
  switch (instructionType) {
    case 'dependency':
      return renderDependencyFields()
    case 'technical':
      return renderTechnicalFields()
    case 'safety':
      return renderSafetyFields()
    case 'quality':
      return renderQualityFields()
    case 'environmental':
      return renderEnvironmentalFields()
    case 'access':
      return renderAccessFields()
    default:
      return null
  }
}

export default DynamicInstructionSection

