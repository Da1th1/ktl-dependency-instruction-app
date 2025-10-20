/**
 * Dynamic Dependency Fields Component
 * Renders different fields based on selected dependency type
 */
import { useFormContext } from 'react-hook-form'
import { Layers, Wrench, Shield, FileCheck, Leaf, Users, HardHat, Settings } from 'lucide-react'
import { FormSection } from './FormSection'
import { FormInput } from './FormInput'
import { FormTextarea } from './FormTextarea'
import { FormSelect } from './FormSelect'
import { FormData } from '../types/form'

export function DynamicDependencyFields() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<FormData>()

  const dependencyType = watch('dependencyType')

  if (!dependencyType) {
    return null
  }

  // GDC Level 1 Fields
  const renderGDCLevel1 = () => (
    <FormSection
      title="GDC Level 1 Details"
      description="Foundation data and structural information"
      icon={<Layers className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Foundation Data Source"
          required
          {...register('dependencyDetails.foundationDataSource', {
            required: 'Foundation data source is required',
          })}
          error={errors.dependencyDetails?.foundationDataSource?.message as string}
          options={[
            { value: 'Legacy', label: 'Legacy' },
            { value: 'As-Built', label: 'As-Built' },
            { value: 'None', label: 'None' },
          ]}
        />

        <FormInput
          label="Assumed Depth"
          type="number"
          {...register('dependencyDetails.assumedDepth')}
          placeholder="e.g., 2.5"
        />

        <FormInput
          label="Tower Reference"
          {...register('dependencyDetails.towerReference')}
          placeholder="e.g., TWR-001"
        />

        <FormInput
          label="Structural Model ID"
          {...register('dependencyDetails.structuralModelId')}
          placeholder="e.g., STR-2024-001"
        />
      </div>
    </FormSection>
  )

  // GDC Level 2 Fields
  const renderGDCLevel2 = () => (
    <FormSection
      title="GDC Level 2 Details"
      description="Trial hole measurements and concrete specifications"
      icon={<Layers className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Trial Hole Reference"
          required
          {...register('dependencyDetails.trialHoleReference', {
            required: 'Trial hole reference is required',
          })}
          error={errors.dependencyDetails?.trialHoleReference?.message as string}
          placeholder="e.g., TH-2024-001"
        />

        <FormInput
          label="Trial Hole Date"
          type="date"
          required
          {...register('dependencyDetails.trialHoleDate', {
            required: 'Trial hole date is required',
          })}
          error={errors.dependencyDetails?.trialHoleDate?.message as string}
        />

        <FormInput
          label="Measured Foundation Depth"
          type="number"
          required
          {...register('dependencyDetails.measuredFoundationDepth', {
            required: 'Measured foundation depth is required',
          })}
          error={errors.dependencyDetails?.measuredFoundationDepth?.message as string}
          placeholder="Depth in meters"
        />

        <FormSelect
          label="Concrete Type"
          required
          {...register('dependencyDetails.concreteType', {
            required: 'Concrete type is required',
          })}
          error={errors.dependencyDetails?.concreteType?.message as string}
          options={[
            { value: 'Blinding', label: 'Blinding' },
            { value: 'Reinforced', label: 'Reinforced' },
            { value: 'Mass Fill', label: 'Mass Fill' },
          ]}
        />

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Photos Attached
          </label>
          <div className="text-sm text-gray-500">
            Use the Site Photos section below to upload trial hole photos
          </div>
        </div>
      </div>
    </FormSection>
  )

  // GDC Level 3 Fields
  const renderGDCLevel3 = () => (
    <FormSection
      title="GDC Level 3 Details"
      description="Foundation redesign and reinforcement details"
      icon={<Layers className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Foundation Redesign Required"
          required
          {...register('dependencyDetails.foundationRedesignRequired', {
            required: 'Please specify if redesign is required',
          })}
          error={errors.dependencyDetails?.foundationRedesignRequired?.message as string}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'No', label: 'No' },
          ]}
        />

        <FormSelect
          label="New Foundation Type"
          {...register('dependencyDetails.newFoundationType')}
          options={[
            { value: 'Pad', label: 'Pad' },
            { value: 'Raft', label: 'Raft' },
            { value: 'Pile', label: 'Pile' },
            { value: 'Stub', label: 'Stub' },
          ]}
        />

        <FormInput
          label="Design Engineer"
          required
          {...register('dependencyDetails.designEngineer', {
            required: 'Design engineer is required',
          })}
          error={errors.dependencyDetails?.designEngineer?.message as string}
          placeholder="e.g., Sarah Williams"
        />

        <FormInput
          label="Reinforcement Schedule Ref"
          {...register('dependencyDetails.reinforcementScheduleRef')}
          placeholder="e.g., RS-2024-001"
        />
      </div>
    </FormSection>
  )

  // Trial Hole / Trial Dig Fields
  const renderTrialHoleDig = () => (
    <FormSection
      title={dependencyType === 'trial-hole' ? 'Trial Hole Details' : 'Trial Dig Details'}
      description="Excavation permits and survey information"
      icon={<Settings className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Permit to Dig Number"
          required
          {...register('dependencyDetails.permitToDigNumber', {
            required: 'Permit to dig number is required',
          })}
          error={errors.dependencyDetails?.permitToDigNumber?.message as string}
          placeholder="e.g., PTD-2024-001"
        />

        <FormSelect
          label="CAT/Genny Scan Done"
          required
          {...register('dependencyDetails.catGennyScanDone', {
            required: 'Please specify if scan is done',
          })}
          error={errors.dependencyDetails?.catGennyScanDone?.message as string}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'No', label: 'No' },
          ]}
        />

        <FormInput
          label="GPS Coordinates"
          {...register('dependencyDetails.gpsCoordinates')}
          placeholder="e.g., 51.5074° N, 0.1278° W"
        />

        <FormInput
          label="Depth to Obstruction"
          type="number"
          {...register('dependencyDetails.depthToObstruction')}
          placeholder="Depth in meters"
        />

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Photo Upload
          </label>
          <div className="text-sm text-gray-500">
            Use the Site Photos section below to upload excavation photos
          </div>
        </div>
      </div>
    </FormSection>
  )

  // Electrical Fields
  const renderElectrical = () => (
    <FormSection
      title="Electrical Details"
      description="DNO, metering, and electrical certification"
      icon={<Wrench className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="DNO Reference"
          required
          {...register('dependencyDetails.dnoReference', {
            required: 'DNO reference is required',
          })}
          error={errors.dependencyDetails?.dnoReference?.message as string}
          placeholder="e.g., DNO-2024-001"
        />

        <FormSelect
          label="Meter Cabinet Type"
          required
          {...register('dependencyDetails.meterCabinetType', {
            required: 'Meter cabinet type is required',
          })}
          error={errors.dependencyDetails?.meterCabinetType?.message as string}
          options={[
            { value: 'SFMC160', label: 'SFMC160' },
            { value: 'SFMC26#', label: 'SFMC26#' },
            { value: 'Cannon D', label: 'Cannon D' },
          ]}
        />

        <FormSelect
          label="SPD Installed"
          required
          {...register('dependencyDetails.spdInstalled', {
            required: 'Please specify if SPD is installed',
          })}
          error={errors.dependencyDetails?.spdInstalled?.message as string}
          options={[
            { value: 'Yes', label: 'Yes' },
            { value: 'No', label: 'No' },
          ]}
        />

        <FormInput
          label="Earth Resistance"
          type="number"
          {...register('dependencyDetails.earthResistance')}
          placeholder="Ohms (Ω)"
        />

        <FormInput
          label="Electrical Certificate ID"
          required
          {...register('dependencyDetails.electricalCertificateId', {
            required: 'Electrical certificate ID is required',
          })}
          error={errors.dependencyDetails?.electricalCertificateId?.message as string}
          placeholder="e.g., EC-2024-001"
          className="md:col-span-2"
        />
      </div>
    </FormSection>
  )

  // Cooling Fields
  const renderCooling = () => (
    <FormSection
      title="Cooling Details"
      description="HVAC and cooling system specifications"
      icon={<Settings className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Cooling Calculator ID"
          {...register('dependencyDetails.coolingCalculatorId')}
          placeholder="e.g., CC-2024-001"
        />

        <FormSelect
          label="Cooling Type"
          required
          {...register('dependencyDetails.coolingType', {
            required: 'Cooling type is required',
          })}
          error={errors.dependencyDetails?.coolingType?.message as string}
          options={[
            { value: 'Free Air', label: 'Free Air' },
            { value: 'Split AC', label: 'Split AC' },
            { value: 'R32', label: 'R32' },
          ]}
        />

        <FormInput
          label="Cooling Capacity"
          type="number"
          {...register('dependencyDetails.coolingCapacity')}
          placeholder="kW"
        />

        <FormSelect
          label="System Status"
          required
          {...register('dependencyDetails.systemStatus', {
            required: 'System status is required',
          })}
          error={errors.dependencyDetails?.systemStatus?.message as string}
          options={[
            { value: 'Existing', label: 'Existing' },
            { value: 'Upgrade', label: 'Upgrade' },
            { value: 'Faulty', label: 'Faulty' },
          ]}
        />
      </div>
    </FormSection>
  )

  // Structural Fields
  const renderStructural = () => (
    <FormSection
      title="Structural Details"
      description="Structural checks and certifications"
      icon={<HardHat className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Structural Check Type"
          required
          {...register('dependencyDetails.structuralCheckType', {
            required: 'Structural check type is required',
          })}
          error={errors.dependencyDetails?.structuralCheckType?.message as string}
          options={[
            { value: 'Tower', label: 'Tower' },
            { value: 'Platform', label: 'Platform' },
            { value: 'Headframe', label: 'Headframe' },
            { value: 'Stub', label: 'Stub' },
          ]}
        />

        <FormInput
          label="Design Load Revision"
          {...register('dependencyDetails.designLoadRevision')}
          placeholder="e.g., DLR-2024-001"
        />

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Structural Cert Uploaded
          </label>
          <div className="text-sm text-gray-500">
            Use the Site Photos section below to upload structural certification
          </div>
        </div>
      </div>
    </FormSection>
  )

  // Acquisition / Legal Fields
  const renderAcquisitionLegal = () => (
    <FormSection
      title="Acquisition / Legal Details"
      description="Leases, access rights, and planning"
      icon={<FileCheck className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput
          label="Code Agreement Reference"
          required
          {...register('dependencyDetails.codeAgreementRef', {
            required: 'Code agreement reference is required',
          })}
          error={errors.dependencyDetails?.codeAgreementRef?.message as string}
          placeholder="e.g., CA-2024-001"
        />

        <FormInput
          label="Lease Expiry"
          type="date"
          {...register('dependencyDetails.leaseExpiry')}
        />

        <FormSelect
          label="Access Confirmation"
          required
          {...register('dependencyDetails.accessConfirmation', {
            required: 'Access confirmation is required',
          })}
          error={errors.dependencyDetails?.accessConfirmation?.message as string}
          options={[
            { value: 'Granted', label: 'Granted' },
            { value: 'Restricted', label: 'Restricted' },
            { value: 'Pending', label: 'Pending' },
          ]}
        />

        <FormInput
          label="Planning Reference"
          {...register('dependencyDetails.planningReference')}
          placeholder="e.g., PLAN-2024-001"
        />
      </div>
    </FormSection>
  )

  // Health & Safety Fields
  const renderHealthSafety = () => (
    <FormSection
      title="Health & Safety Details"
      description="H&S requirements and compliance"
      icon={<Shield className="w-6 h-6" />}
    >
      <div className="space-y-5">
        <FormTextarea
          label="Safety Requirements"
          required
          {...register('dependencyDetails.safetyRequirements', {
            required: 'Safety requirements are required',
          })}
          error={errors.dependencyDetails?.safetyRequirements?.message as string}
          placeholder="List all safety requirements..."
          rows={4}
        />

        <FormTextarea
          label="Risk Assessment"
          required
          {...register('dependencyDetails.riskAssessment', {
            required: 'Risk assessment is required',
          })}
          error={errors.dependencyDetails?.riskAssessment?.message as string}
          placeholder="Detail risk assessment findings..."
          rows={4}
        />

        <FormTextarea
          label="PPE Required"
          {...register('dependencyDetails.ppeRequired')}
          placeholder="e.g., Hard hat, safety harness, goggles..."
          rows={2}
        />

        <FormTextarea
          label="Method Statement Reference"
          {...register('dependencyDetails.methodStatementRef')}
          placeholder="e.g., MS-2024-001"
          rows={2}
        />
      </div>
    </FormSection>
  )

  // Multi-Operator Fields
  const renderMultiOperator = () => (
    <FormSection
      title="Multi-Operator Details"
      description="Shared site coordination"
      icon={<Users className="w-6 h-6" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormTextarea
          label="Operators Involved"
          required
          {...register('dependencyDetails.operatorsInvolved', {
            required: 'Operators involved is required',
          })}
          error={errors.dependencyDetails?.operatorsInvolved?.message as string}
          placeholder="List all operators (e.g., VF, EE, H3G)..."
          rows={3}
          className="md:col-span-2"
        />

        <FormInput
          label="Coordination Meeting Date"
          type="date"
          {...register('dependencyDetails.coordinationMeetingDate')}
        />

        <FormInput
          label="Shared Agreement Reference"
          {...register('dependencyDetails.sharedAgreementRef')}
          placeholder="e.g., SA-2024-001"
        />

        <FormTextarea
          label="Coordination Notes"
          {...register('dependencyDetails.coordinationNotes')}
          placeholder="Notes from coordination meetings..."
          rows={3}
          className="md:col-span-2"
        />
      </div>
    </FormSection>
  )

  // Construction Fields
  const renderConstruction = () => (
    <FormSection
      title="Construction Details"
      description="Construction activities and coordination"
      icon={<HardHat className="w-6 h-6" />}
    >
      <div className="space-y-5">
        <FormTextarea
          label="Construction Activities"
          required
          {...register('dependencyDetails.constructionActivities', {
            required: 'Construction activities are required',
          })}
          error={errors.dependencyDetails?.constructionActivities?.message as string}
          placeholder="Detail all construction activities required..."
          rows={4}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormInput
            label="Contractor"
            required
            {...register('dependencyDetails.contractor', {
              required: 'Contractor is required',
            })}
            error={errors.dependencyDetails?.contractor?.message as string}
            placeholder="e.g., ABC Construction Ltd"
          />

          <FormInput
            label="Site Manager"
            {...register('dependencyDetails.siteManager')}
            placeholder="e.g., Mike Wilson"
          />
        </div>

        <FormTextarea
          label="Resource Requirements"
          {...register('dependencyDetails.resourceRequirements')}
          placeholder="List equipment, materials, labor requirements..."
          rows={3}
        />
      </div>
    </FormSection>
  )

  // Operational Fields
  const renderOperational = () => (
    <FormSection
      title="Operational Details"
      description="Operational requirements and constraints"
      icon={<Settings className="w-6 h-6" />}
    >
      <div className="space-y-5">
        <FormTextarea
          label="Operational Requirements"
          required
          {...register('dependencyDetails.operationalRequirements', {
            required: 'Operational requirements are required',
          })}
          error={errors.dependencyDetails?.operationalRequirements?.message as string}
          placeholder="Detail operational requirements..."
          rows={4}
        />

        <FormTextarea
          label="Service Impact"
          {...register('dependencyDetails.serviceImpact')}
          placeholder="Describe any service impacts..."
          rows={3}
        />

        <FormTextarea
          label="Acceptance Criteria"
          required
          {...register('dependencyDetails.acceptanceCriteria', {
            required: 'Acceptance criteria are required',
          })}
          error={errors.dependencyDetails?.acceptanceCriteria?.message as string}
          placeholder="Define acceptance criteria..."
          rows={3}
        />
      </div>
    </FormSection>
  )

  // Render based on dependency type
  switch (dependencyType) {
    case 'gdc-level-1':
      return renderGDCLevel1()
    case 'gdc-level-2':
      return renderGDCLevel2()
    case 'gdc-level-3':
      return renderGDCLevel3()
    case 'trial-hole':
    case 'trial-dig':
      return renderTrialHoleDig()
    case 'electrical':
      return renderElectrical()
    case 'cooling':
      return renderCooling()
    case 'structural':
      return renderStructural()
    case 'acquisition-legal':
      return renderAcquisitionLegal()
    case 'health-safety':
      return renderHealthSafety()
    case 'multi-operator':
      return renderMultiOperator()
    case 'construction':
      return renderConstruction()
    case 'operational':
      return renderOperational()
    default:
      return null
  }
}

export default DynamicDependencyFields

