
import Item from '../models/Item.js'
import mongoose from 'mongoose'

export const createItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      type,
      location,
      date,
      image
    } = req.body

    if (!title || !description || !category || !type || !location || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all fields'
      })
    }

    if (
      typeof title !== 'string' ||
      typeof description !== 'string' ||
      typeof category !== 'string' ||
      typeof location !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid input data'
      })
    }

    if (image && typeof image !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid image URL'
      })
    }

    const cleanTitle = title.trim()
    const cleanDescription = description.trim()
    const cleanCategory = category.trim()
    const cleanLocation = location.trim()

    if (cleanTitle.length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Title must contain at least 3 characters'
      })
    }

    if (cleanDescription.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Description must contain at least 10 characters'
      })
    }

    if (!cleanCategory || !cleanLocation) {
      return res.status(400).json({
        success: false,
        message: 'Category and location are required'
      })
    }

    if (!['Lost', 'Found'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Type must be Lost or Found'
      })
    }

    const selectedDate = new Date(date)

    if (
      typeof date !== 'string' ||
      !date.trim() ||
      Number.isNaN(selectedDate.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid date'
      })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    selectedDate.setHours(0, 0, 0, 0)

    if (selectedDate > today) {
      return res.status(400).json({
        success: false,
        message: 'Date cannot be in the future'
      })
    }

    const item = await Item.create({
      title: cleanTitle,
      description: cleanDescription,
      category: cleanCategory,
      type,
      location: cleanLocation,
      date,
      image: image || '',
      reportedBy: req.user.id
    })

    res.status(201).json({
      success: true,
      message: 'Item reported successfully',
      item
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to report item'
    })
  }
}

export const getAllItems = async (req, res) => {
  try {
    const { type, category, search } = req.query

    const page = Math.max(1, parseInt(req.query.page) || 1)
    const limit = 5
    const skip = (page - 1) * limit

    const filter = {}

    if (type) {
      filter.type = type
    }

    if (category) {
      filter.category = category
    }

    if (search) {
      filter.title = {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        $options: 'i'
      }
    }

    const totalItems = await Item.countDocuments(filter)

    const items = await Item.find(filter)
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    res.status(200).json({
      success: true,
      count: items.length,
      totalItems,
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit),
      items
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch items'
    })
  }
}

export const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({
      reportedBy: req.user.id
    })
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: items.length,
      items
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch your items'
    })
  }
}

export const deleteMyItem = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID'
      })
    }

    const item = await Item.findOneAndDelete({
      _id: req.params.id,
      reportedBy: req.user.id
    })

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found or you are not authorized to delete it'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Item deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete item'
    })
  }
}

export const updateItemStatus = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID'
      })
    }

    const { status } = req.body

    const allowedStatuses = ['Available', 'Claimed', 'Returned']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item status'
      })
    }

    const item = await Item.findOneAndUpdate(
      {
        _id: req.params.id,
        reportedBy: req.user.id
      },
      { status },
      { new: true, runValidators: true }
    )

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found or unauthorized'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Item status updated successfully',
      item
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update item status'
    })
  }
}

export const getItemById = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID'
      })
    }

    const item = await Item.findById(req.params.id)
      .populate('reportedBy', 'name email')

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      })
    }

    res.status(200).json({
      success: true,
      item
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch item details'
    })
  }
}
