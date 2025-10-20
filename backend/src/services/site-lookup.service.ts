/**
 * Site Lookup Service
 * Handles site information lookup from the database
 */
import { query } from '../utils/db.js';
import { AppError } from '../middleware/error-handler.js';

export interface SiteInfo {
  siteId: string;
  siteName: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  projectManager?: string;
  projectNumber?: string;
  contractorName?: string;
  contactPerson?: string;
  contactPhone?: string;
  contactEmail?: string;
  additionalData?: any;
}

/**
 * Look up site by ID
 * @param siteId - Site identifier
 * @returns Site information or null if not found
 */
export async function findSiteBySiteId(siteId: string): Promise<SiteInfo | null> {
  try {
    const result = await query(
      `SELECT 
        project_id as "siteId",
        project_name as "siteName",
        address,
        city,
        state,
        zip_code as "zipCode",
        project_manager as "projectManager",
        project_number as "projectNumber",
        contractor_name as "contractorName",
        contact_person as "contactPerson",
        contact_phone as "contactPhone",
        contact_email as "contactEmail",
        additional_data as "additionalData"
      FROM site_lookup
      WHERE LOWER(project_id) = LOWER($1)
      LIMIT 1`,
      [siteId]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  } catch (error) {
    console.error('Error looking up site:', error);
    throw new AppError('Database error during site lookup', 500, 'DB_LOOKUP_ERROR');
  }
}

/**
 * Search sites by name (partial match)
 * @param searchTerm - Search term
 * @param limit - Maximum number of results
 * @returns Array of matching sites
 */
export async function searchSitesByName(
  searchTerm: string,
  limit: number = 10
): Promise<SiteInfo[]> {
  try {
    const result = await query(
      `SELECT 
        project_id as "siteId",
        project_name as "siteName",
        address,
        city,
        state,
        project_manager as "projectManager"
      FROM site_lookup
      WHERE project_name ILIKE $1
      ORDER BY project_name
      LIMIT $2`,
      [`%${searchTerm}%`, limit]
    );

    return result.rows;
  } catch (error) {
    console.error('Error searching sites:', error);
    throw new AppError('Database error during site search', 500, 'DB_SEARCH_ERROR');
  }
}

/**
 * Get total count of sites in lookup table
 * @returns Total site count
 */
export async function getSiteCount(): Promise<number> {
  try {
    const result = await query('SELECT COUNT(*) as count FROM site_lookup');
    return parseInt(result.rows[0].count, 10);
  } catch (error) {
    console.error('Error getting site count:', error);
    throw new AppError('Database error getting site count', 500, 'DB_COUNT_ERROR');
  }
}

export default {
  findSiteBySiteId,
  searchSitesByName,
  getSiteCount,
};
