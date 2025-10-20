import { prisma } from '../lib/database.js'
import { InstructionSubmission } from '../lib/validation.js'

export interface CreateInstructionResult {
  success: boolean
  instructionId?: string
  error?: string
}

/**
 * Create a new instruction record in the database
 * @param data - Validated instruction submission data
 */
export async function createInstruction(
  data: InstructionSubmission
): Promise<CreateInstructionResult> {
  try {
    // Parse dates
    const startDate = new Date(data.scheduleInfo.startDate)
    const endDate = new Date(data.scheduleInfo.endDate)

    // Create instruction record with images
    const instruction = await prisma.instruction.create({
      data: {
        siteId: data.siteId,
        
        // Project Information
        projectName: data.projectInfo.projectName,
        projectNumber: data.projectInfo.projectNumber,
        location: data.projectInfo.location,
        contractorName: data.projectInfo.contractorName,
        contactPerson: data.projectInfo.contactPerson,
        contactPhone: data.projectInfo.contactPhone,
        contactEmail: data.projectInfo.contactEmail,
        
        // Dependency Details
        dependencyType: data.dependencyDetails.dependencyType,
        description: data.dependencyDetails.description,
        requiredBy: data.dependencyDetails.requiredBy,
        priority: data.dependencyDetails.priority,
        estimatedDuration: data.dependencyDetails.estimatedDuration,
        dependencies: data.dependencyDetails.dependencies,
        
        // Technical Information
        equipmentRequired: data.technicalInfo.equipmentRequired,
        materialsRequired: data.technicalInfo.materialsRequired,
        specialRequirements: data.technicalInfo.specialRequirements,
        safetyConsiderations: data.technicalInfo.safetyConsiderations,
        qualityStandards: data.technicalInfo.qualityStandards,
        
        // Schedule Information
        startDate,
        endDate,
        criticalPath: data.scheduleInfo.criticalPath,
        bufferDays: data.scheduleInfo.bufferDays,
        milestones: data.scheduleInfo.milestones,
        
        // Additional Notes
        additionalNotes: data.additionalNotes,
        
        // Email Information
        recipientEmails: data.recipientEmails || [],
        emailStatus: 'pending',
        
        // Images
        images: {
          create: data.sitePhotos.map((photo) => ({
            imageUrl: photo.imageUrl,
            imageKey: photo.imageKey,
            filename: photo.filename,
            contentType: photo.contentType,
            size: photo.size,
          })),
        },
      },
      include: {
        images: true,
      },
    })

    console.log(`[Instruction Service] Created instruction ${instruction.id}`)

    return {
      success: true,
      instructionId: instruction.id,
    }
  } catch (error) {
    console.error('[Instruction Service] Error creating instruction:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create instruction',
    }
  }
}

/**
 * Get instruction by ID
 * @param instructionId - Instruction UUID
 */
export async function getInstructionById(instructionId: string) {
  try {
    const instruction = await prisma.instruction.findUnique({
      where: { id: instructionId },
      include: {
        images: true,
      },
    })

    if (!instruction) {
      throw new Error('Instruction not found')
    }

    return instruction
  } catch (error) {
    console.error('[Instruction Service] Error fetching instruction:', error)
    throw error
  }
}

/**
 * Update instruction with PDF information
 * @param instructionId - Instruction UUID
 * @param pdfUrl - URL of the generated PDF
 * @param pdfFilename - Filename of the PDF
 */
export async function updateInstructionWithPdf(
  instructionId: string,
  pdfUrl: string,
  pdfFilename: string
) {
  try {
    return await prisma.instruction.update({
      where: { id: instructionId },
      data: {
        pdfUrl,
        pdfFilename,
        pdfGeneratedAt: new Date(),
      },
    })
  } catch (error) {
    console.error('[Instruction Service] Error updating instruction with PDF:', error)
    throw error
  }
}

/**
 * Update instruction email status
 * @param instructionId - Instruction UUID
 * @param status - Email status (sent, failed)
 * @param retryCount - Number of retry attempts
 */
export async function updateInstructionEmailStatus(
  instructionId: string,
  status: 'sent' | 'failed' | 'pending',
  retryCount?: number
) {
  try {
    return await prisma.instruction.update({
      where: { id: instructionId },
      data: {
        emailStatus: status,
        emailSentAt: status === 'sent' ? new Date() : undefined,
        emailRetryCount: retryCount,
      },
    })
  } catch (error) {
    console.error('[Instruction Service] Error updating email status:', error)
    throw error
  }
}

/**
 * List all instructions with pagination
 * @param limit - Maximum number of results
 * @param offset - Number of results to skip
 */
export async function listInstructions(limit: number = 20, offset: number = 0) {
  try {
    const [instructions, totalCount] = await Promise.all([
      prisma.instruction.findMany({
        take: limit,
        skip: offset,
        orderBy: { createdAt: 'desc' },
        include: {
          images: {
            select: {
              id: true,
              imageUrl: true,
              filename: true,
            },
          },
        },
      }),
      prisma.instruction.count(),
    ])

    return {
      instructions,
      totalCount,
      hasMore: offset + limit < totalCount,
    }
  } catch (error) {
    console.error('[Instruction Service] Error listing instructions:', error)
    throw error
  }
}

/**
 * Delete instruction by ID
 * @param instructionId - Instruction UUID
 */
export async function deleteInstruction(instructionId: string) {
  try {
    await prisma.instruction.delete({
      where: { id: instructionId },
    })

    console.log(`[Instruction Service] Deleted instruction ${instructionId}`)
    return true
  } catch (error) {
    console.error('[Instruction Service] Error deleting instruction:', error)
    throw error
  }
}

