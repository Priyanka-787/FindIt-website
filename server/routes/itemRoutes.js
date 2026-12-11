
import express from 'express'

import {
  createItem,
  getAllItems,
  getMyItems,
  deleteMyItem,
  updateItemStatus,
  getItemById
} from '../controllers/itemController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// Get all items
router.get('/', getAllItems)

// Get logged-in user's reports
router.get('/my', protect, getMyItems)

// Get single item details
router.get('/:id', getItemById)

// Create new item
router.post('/', protect, createItem)

// Delete own report
router.delete('/:id', protect, deleteMyItem)

// Update own item status
router.patch('/:id/status', protect, updateItemStatus)

export default router
