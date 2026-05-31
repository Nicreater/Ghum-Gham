import express from 'express';
const router = express.Router();
import { getLocations, getLocationById, createLocation, approveLocation } from '../controllers/locationController.js';

// Get all locations
router.get('/', getLocations);

// Get location by id
router.get('/:id', getLocationById);

// Create new location
router.post('/', createLocation);

// Approve location (Admin only in the future)
router.put('/:id/approve', approveLocation);

export default router;
