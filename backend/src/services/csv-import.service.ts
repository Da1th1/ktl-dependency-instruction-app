import { prisma } from '../lib/database.js'
import { parseCsvFile, validateCsvStructure, mapCsvRowToSiteData } from '../lib/csv-parser.js'

export interface ImportResult {
  success: boolean
  recordsImported: number
  errors: string[]
  filename: string
}

/**
 * Import CSV data into the lookup_sites table
 * @param filePath - Path to the CSV file
 * @param clearExisting - Whether to clear existing data before import
 */
export async function importCsvData(
  filePath: string,
  clearExisting: boolean = true
): Promise<ImportResult> {
  const errors: string[] = []
  let recordsImported = 0
  const filename = filePath.split('/').pop() || 'unknown'

  try {
    console.log(`[CSV Import] Starting import from ${filePath}`)

    // Parse CSV file
    const parseResult = await parseCsvFile(filePath)
    
    if (parseResult.errors.length > 0) {
      parseResult.errors.forEach((error) => {
        errors.push(`Row ${error.row}: ${error.message}`)
      })
    }

    // Validate CSV structure
    const requiredColumns = ['Site ID', 'Site Name', 'Address', 'Project Manager']
    const validation = validateCsvStructure(parseResult.data, requiredColumns)
    
    if (!validation.valid) {
      const errorMsg = `Missing required columns: ${validation.missingColumns.join(', ')}`
      errors.push(errorMsg)
      
      await prisma.csvImportLog.create({
        data: {
          filename,
          recordsCount: 0,
          status: 'failed',
          errorMessage: errorMsg,
        },
      })

      return {
        success: false,
        recordsImported: 0,
        errors,
        filename,
      }
    }

    // Clear existing data if requested
    if (clearExisting) {
      console.log('[CSV Import] Clearing existing lookup data')
      await prisma.lookupSite.deleteMany({})
    }

    // Import data in batches
    const batchSize = 100
    const totalRows = parseResult.data.length
    
    for (let i = 0; i < totalRows; i += batchSize) {
      const batch = parseResult.data.slice(i, i + batchSize)
      
      try {
        const sitesData = batch.map((row) => {
          const siteData = mapCsvRowToSiteData(row)
          
          // Validate required fields
          if (!siteData.siteId || !siteData.siteName || !siteData.address || !siteData.projectManager) {
            throw new Error(`Row ${i + batch.indexOf(row) + 1}: Missing required fields`)
          }
          
          return siteData
        })

        await prisma.lookupSite.createMany({
          data: sitesData,
          skipDuplicates: true, // Skip if siteId already exists
        })

        recordsImported += sitesData.length
        console.log(`[CSV Import] Imported batch ${Math.floor(i / batchSize) + 1}: ${sitesData.length} records`)
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error in batch'
        errors.push(errorMsg)
        console.error(`[CSV Import] Error in batch ${Math.floor(i / batchSize) + 1}:`, errorMsg)
      }
    }

    // Log import result
    await prisma.csvImportLog.create({
      data: {
        filename,
        recordsCount: recordsImported,
        status: errors.length === 0 ? 'success' : 'failed',
        errorMessage: errors.length > 0 ? errors.join('\n') : null,
      },
    })

    console.log(`[CSV Import] Completed. Imported ${recordsImported}/${totalRows} records`)

    return {
      success: errors.length === 0,
      recordsImported,
      errors,
      filename,
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown import error'
    errors.push(errorMsg)
    
    await prisma.csvImportLog.create({
      data: {
        filename,
        recordsCount: 0,
        status: 'failed',
        errorMessage: errorMsg,
      },
    })

    console.error('[CSV Import] Fatal error:', errorMsg)

    return {
      success: false,
      recordsImported: 0,
      errors,
      filename,
    }
  }
}

/**
 * Get the most recent CSV import log
 */
export async function getLatestImportLog() {
  return await prisma.csvImportLog.findFirst({
    orderBy: { importedAt: 'desc' },
  })
}

/**
 * Get all import logs with pagination
 */
export async function getImportLogs(limit: number = 10, offset: number = 0) {
  return await prisma.csvImportLog.findMany({
    orderBy: { importedAt: 'desc' },
    take: limit,
    skip: offset,
  })
}

