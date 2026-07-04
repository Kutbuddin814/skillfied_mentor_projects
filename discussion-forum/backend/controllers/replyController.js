const Reply = require("../models/Reply");
const Thread = require("../models/Thread");
const Notification = require("../models/Notification");

// ======================================
// Create Reply
// ======================================

const createReply = async (req, res) => {

  try {

    const { content } = req.body;

    if (!content) {

      return res.status(400).json({
        success: false,
        message: "Reply content is required",
      });

    }

    const thread = await Thread.findById(req.params.threadId);

    if (!thread) {

      return res.status(404).json({
        success: false,
        message: "Thread not found",
      });

    }

    const reply = await Reply.create({

      thread: thread._id,

      author: req.user._id,

      content,

    });

    const populatedReply = await Reply.findById(reply._id)
      .populate("author", "name email role");

    // Notify thread owner

    if (thread.author.toString() !== req.user._id.toString()) {

      const notification = await Notification.create({

        user: thread.author,

        sender: req.user._id,

        thread: thread._id,

        message: `${req.user.name} replied to your thread.`,

        type: "reply",

        isRead: false,

      });

      const io = req.app.get("io");

      if (io) {

        io.to(thread.author.toString()).emit(

          "newNotification",

          notification

        );

      }

    }

    res.status(201).json({

      success: true,

      message: "Reply added successfully",

      reply: populatedReply,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Get Replies
// ======================================

const getReplies = async (req, res) => {

  try {

    const replies = await Reply.find({

      thread: req.params.threadId,

    })

      .populate("author", "name email role")

      .sort({

        createdAt: 1,

      });

    res.status(200).json({

      success: true,

      count: replies.length,

      replies,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Accept Reply
// ======================================

const acceptReply = async (req, res) => {

  try {

    const reply = await Reply.findById(req.params.replyId);

    if (!reply) {

      return res.status(404).json({

        success: false,

        message: "Reply not found",

      });

    }

    const thread = await Thread.findById(reply.thread);

    if (!thread) {

      return res.status(404).json({

        success: false,

        message: "Thread not found",

      });

    }

    // Only thread owner

    if (

      thread.author.toString() !==

      req.user._id.toString()

    ) {

      return res.status(403).json({

        success: false,

        message: "Only thread owner can accept replies.",

      });

    }

    // Remove old accepted answer

    await Reply.updateMany(

      {

        thread: thread._id,

      },

      {

        isAccepted: false,

      }

    );

    reply.isAccepted = true;

    await reply.save();

    // Notify reply author

    if (

      reply.author.toString() !==

      req.user._id.toString()

    ) {

      const notification =

        await Notification.create({

          user: reply.author,

          sender: req.user._id,

          thread: thread._id,

          message:

            "Your reply has been accepted.",

          type: "accepted",

          isRead: false,

        });

      const io = req.app.get("io");

      if (io) {

        io.to(reply.author.toString()).emit(

          "newNotification",

          notification

        );

      }

    }

    res.status(200).json({

      success: true,

      message: "Reply accepted successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Update Reply
// ======================================

const updateReply = async (req, res) => {

  try {

    const reply = await Reply.findById(

      req.params.replyId

    );

    if (!reply) {

      return res.status(404).json({

        success: false,

        message: "Reply not found",

      });

    }

    if (

      reply.author.toString() !==

      req.user._id.toString()

    ) {

      return res.status(403).json({

        success: false,

        message: "Unauthorized",

      });

    }

    reply.content =

      req.body.content ||

      reply.content;

    await reply.save();

    res.status(200).json({

      success: true,

      message: "Reply updated successfully",

      reply,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// Delete Reply
// ======================================

const deleteReply = async (req, res) => {

  try {

    const reply = await Reply.findById(

      req.params.replyId

    );

    if (!reply) {

      return res.status(404).json({

        success: false,

        message: "Reply not found",

      });

    }

    if (

      reply.author.toString() !==

        req.user._id.toString() &&

      req.user.role !== "admin" &&

      req.user.role !== "moderator"

    ) {

      return res.status(403).json({

        success: false,

        message: "Unauthorized",

      });

    }

    await reply.deleteOne();

    res.status(200).json({

      success: true,

      message: "Reply deleted successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

module.exports = {

  createReply,

  getReplies,

  acceptReply,

  updateReply,

  deleteReply,

};