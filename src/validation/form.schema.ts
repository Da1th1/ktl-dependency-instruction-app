/**
 * Form Validation Schema
 * Zod schemas for form validation
 */
import { z } from 'zod'

// Project Information Schema
export const projectInfoSchema = z.object({
  projectName: z.string().min(1, 'Project name is required'),
  projectNumber: z.string().min(1, 'Project number is required'),
  location: z.string().min(1, 'Location is required'),
  contractorName: z.string().min(1, 'Contractor name is required'),
  contactPerson: z.string().min(1, 'Contact person is required'),
  contactPhone: z
    .string()
    .min(1, 'Contact phone is required')
    .regex(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid phone number format'
    ),
  contactEmail: z
    .string()
    .min(1, 'Contact email is required')
    .email('Invalid email address'),
})

// Dependency Details Schema
export const dependencyDetailsSchema = z.object({
  dependencyType: z.string().min(1, 'Dependency type is required'),
  description: z.string().min(1, 'Description is required'),
  requiredBy: z.string().min(1, 'Required by date is required'),
  priority: z.enum(['High', 'Medium', 'Low']),
  estimatedDuration: z.string().min(1, 'Estimated duration is required'),
  dependencies: z.string().min(1, 'Dependencies are required'),
})

// Technical Information Schema
export const technicalInfoSchema = z.object({
  equipmentRequired: z.string().min(1, 'Equipment required is required'),
  materialsRequired: z.string().min(1, 'Materials required is required'),
  specialRequirements: z.string().optional(),
  safetyConsiderations: z.string().min(1, 'Safety considerations are required'),
  qualityStandards: z.string().min(1, 'Quality standards are required'),
})

// Schedule Information Schema
export const scheduleInfoSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  criticalPath: z.boolean(),
  bufferDays: z.string().optional(),
  milestones: z.string().optional(),
})

// Site Photo Schema
export const sitePhotoSchema = z.object({
  id: z.string(),
  file: z.instanceof(File),
  preview: z.string(),
  uploadedAt: z.date(),
})

// Complete Form Schema
export const formDataSchema = z.object({
  siteId: z.string().optional(),
  projectInfo: projectInfoSchema,
  dependencyDetails: dependencyDetailsSchema,
  technicalInfo: technicalInfoSchema,
  scheduleInfo: scheduleInfoSchema,
  sitePhotos: z.array(sitePhotoSchema).max(3, 'Maximum 3 photos allowed'),
  additionalNotes: z.string().optional(),
})

export type FormDataType = z.infer<typeof formDataSchema>

// Helper function to check if all mandatory fields are filled
export function validateMandatoryFields(formData: any): {
  isValid: boolean
  invalidSections: string[]
} {
  const invalidSections: string[] = []

  try {
    projectInfoSchema.parse(formData.projectInfo)
  } catch {
    invalidSections.push('Project Information')
  }

  try {
    dependencyDetailsSchema.parse(formData.dependencyDetails)
  } catch {
    invalidSections.push('Dependency Details')
  }

  try {
    technicalInfoSchema.parse(formData.technicalInfo)
  } catch {
    invalidSections.push('Technical Information')
  }

  try {
    scheduleInfoSchema.parse(formData.scheduleInfo)
  } catch {
    invalidSections.push('Schedule Information')
  }

  return {
    isValid: invalidSections.length === 0,
    invalidSections,
  }
}

export default formDataSchema

