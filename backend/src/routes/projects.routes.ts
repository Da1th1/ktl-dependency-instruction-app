/**
 * Projects API Routes
 * Endpoints for project lookup operations (alias for sites)
 */
import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/error-handler.js';
import { findSiteBySiteId, searchSitesByName, getSiteCount } from '../services/site-lookup.service.js';

const router = Router();

/**
 * GET /api/projects/:projectId
 * Look up project by Project ID
 */
router.get(
  '/:projectId',
  asyncHandler(async (req: Request, res: Response) => {
    const { projectId } = req.params;

    if (!projectId || projectId.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_PROJECT_ID',
          message: 'Project ID is required',
        },
      });
    }

    // Use the site lookup service (it queries project_id column now)
    const project = await findSiteBySiteId(projectId.trim());

    if (!project) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'PROJECT_NOT_FOUND',
          message: 'Project not found. Please verify Project ID.',
        },
      });
    }

    // Remap field names for frontend
    const additionalData = project.additionalData || {};
    const projectData = {
      projectId: project.siteId,
      projectName: project.siteName,
      sharepointFolder: additionalData.sharepoint_folder || '',
      siteType: additionalData.site_type || '',
      siteAddress: project.address || '',
      sitePostCode: project.zipCode || '',
      eastings: additionalData.eastings || '',
      northings: additionalData.northings || '',
      // Legacy fields
      address: project.address,
      city: project.city,
      state: project.state,
      zipCode: project.zipCode,
      projectManager: project.projectManager,
      projectNumber: project.projectNumber,
      contractorName: project.contractorName,
      contactPerson: project.contactPerson,
      contactPhone: project.contactPhone,
      contactEmail: project.contactEmail,
    };

    res.json({
      success: true,
      project: projectData,
    });
  })
);

/**
 * GET /api/projects
 * Search projects by name
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const { q, limit } = req.query;

    if (!q || typeof q !== 'string' || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_QUERY',
          message: 'Search query (q) is required',
        },
      });
    }

    const searchLimit = limit ? parseInt(limit as string, 10) : 10;

    const projects = await searchSitesByName(q.trim(), searchLimit);

    // Remap field names
    const projectsData = projects.map((p) => ({
      projectId: p.siteId,
      projectName: p.siteName,
      address: p.address,
      city: p.city,
      state: p.state,
      projectManager: p.projectManager,
    }));

    res.json({
      success: true,
      projects: projectsData,
      count: projectsData.length,
    });
  })
);

/**
 * GET /api/projects/stats/count
 * Get total count of projects in lookup table
 */
router.get(
  '/stats/count',
  asyncHandler(async (req: Request, res: Response) => {
    const count = await getSiteCount();

    res.json({
      success: true,
      count,
    });
  })
);

export default router;

