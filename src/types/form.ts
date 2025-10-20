/**
 * Type definitions for the KTL Dependency Instruction Form
 * Based on PowerApps-style form structure
 */

export interface SitePhoto {
  id: string
  file: File
  preview: string
  uploadedAt: Date
}

export interface ProjectInformation {
  ktlProjectName: string
  sharepointFolder: string
  siteType: string
  siteAddress: string
  sitePostCode: string
  eastings: string
  northings: string
}

export interface DependencyDetails {
  dependencyType: string
  description: string
  requiredBy: string
  priority: 'High' | 'Medium' | 'Low'
  estimatedDuration: string
  dependencies: string
}

export interface TechnicalInformation {
  equipmentRequired: string
  materialsRequired: string
  specialRequirements: string
  safetyConsiderations: string
  qualityStandards: string
}

export interface ScheduleInformation {
  startDate: string
  endDate: string
  criticalPath: boolean
  bufferDays: string
  milestones: string
}

export interface FormData {
  projectId?: string
  projectInfo: ProjectInformation
  // Base fields (always visible)
  dependencyType: string
  dependencyStatus: DependencyStatus
  owner: string
  targetCompletionDate: string
  comments: string
  // Dynamic fields based on dependency type
  dependencyDetails: Record<string, any>
  sitePhotos: SitePhoto[]
  // Legacy fields for backwards compatibility
  instructionType?: string
  instructionDetails?: Record<string, any>
  additionalNotes?: string
  technicalInfo?: TechnicalInformation
  scheduleInfo?: ScheduleInformation
}

export type DependencyType = 
  | 'gdc-level-1'
  | 'gdc-level-2'
  | 'gdc-level-3'
  | 'trial-hole'
  | 'trial-dig'
  | 'electrical'
  | 'cooling'
  | 'structural'
  | 'acquisition-legal'
  | 'health-safety'
  | 'multi-operator'
  | 'construction'
  | 'operational'

export type DependencyStatus = 'Pending' | 'In Progress' | 'Complete' | 'Not Required'

export interface ProjectLookupStatus {
  status: 'idle' | 'loading' | 'success' | 'error'
  message?: string
}

export const emptyFormData: FormData = {
  projectId: '',
  projectInfo: {
    ktlProjectName: '',
    sharepointFolder: '',
    siteType: '',
    siteAddress: '',
    sitePostCode: '',
    eastings: '',
    northings: '',
  },
  dependencyType: '',
  dependencyStatus: 'Pending',
  owner: '',
  targetCompletionDate: '',
  comments: '',
  dependencyDetails: {},
  technicalInfo: {
    equipmentRequired: '',
    materialsRequired: '',
    specialRequirements: '',
    safetyConsiderations: '',
    qualityStandards: '',
  },
  scheduleInfo: {
    startDate: '',
    endDate: '',
    criticalPath: false,
    bufferDays: '',
    milestones: '',
  },
  sitePhotos: [],
  additionalNotes: '',
}

