const Message = require('../models/Message');

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private (Admin)
const getMessages = async (req, res, next) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query;
    let query = {};

    if (isRead !== undefined) {
      query.isRead = isRead === 'true';
    }

    const messages = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Message.countDocuments(query);

    res.json({
      success: true,
      messages,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single message
// @route   GET /api/messages/:id
// @access  Private (Admin)
const getMessage = async (req, res, next) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Mark as read if not already
    if (!message.isRead) {
      message.isRead = true;
      await message.save();
    }

    res.json({
      success: true,
      message
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send new message
// @route   POST /api/messages
// @access  Public
const createMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const newMessage = await Message.create({
      name,
      email,
      message,
      sender: 'user'
    });

    res.status(201).json({
      success: true,
      message: newMessage
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reply to message
// @route   PUT /api/messages/:id/reply
// @access  Private (Admin)
const replyToMessage = async (req, res, next) => {
  try {
    const { adminReply } = req.body;

    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    message.adminReply = adminReply;
    message.repliedAt = Date.now();
    message.isRead = true;

    await message.save();

    res.json({
      success: true,
      message
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark message as read
// @route   PUT /api/messages/:id/read
// @access  Private (Admin)
const markAsRead = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json({
      success: true,
      message
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private (Admin)
const deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get message statistics
// @route   GET /api/messages/stats
// @access  Private (Admin)
const getMessageStats = async (req, res, next) => {
  try {
    const total = await Message.countDocuments();
    const unread = await Message.countDocuments({ isRead: false });
    const replied = await Message.countDocuments({ adminReply: { $ne: '' } });

    res.json({
      success: true,
      stats: {
        total,
        unread,
        replied,
        unreadPercentage: total > 0 ? Math.round((unread / total) * 100) : 0
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMessages,
  getMessage,
  createMessage,
  replyToMessage,
  markAsRead,
  deleteMessage,
  getMessageStats
};
