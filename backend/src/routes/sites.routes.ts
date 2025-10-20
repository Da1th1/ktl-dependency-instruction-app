/**
 * Sites API Routes
 * Endpoints for site lookup operations
 */
import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/error-handler.js';
import { findSiteBySiteId, searchSitesByName, getSiteCount } from '../services/site-lookup.service.js';

const router = Router();

/**
 * GET /api/sites/:siteId
 * Look up site by Site ID
 */
router.get(
  '/:siteId',
  asyncHandler(async (req: Request, res: Response) => {
    const { siteId } = req.params;

    if (!siteId || siteId.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_SITE_ID',
          message: 'Site ID is required',
        },
      });
    }

    const site = await findSiteBySiteId(siteId.trim());

    if (!site) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SITE_NOT_FOUND',
          message: 'Site not found. Please verify Site ID.',
        },
      });
    }

    res.json({
      success: true,
      site,
    });
  })
);

/**
 * GET /api/sites
 * Search sites by name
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

    const sites = await searchSitesByName(q.trim(), searchLimit);

    res.json({
      success: true,
      sites,
      count: sites.length,
    });
  })
);

/**
 * GET /api/sites/stats/count
 * Get total count of sites in lookup table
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

