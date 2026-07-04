const Thread = require("../models/Thread");

// ==============================
// Create Thread
// ==============================

const createThread = async (req, res) => {
  try {
    const { title, description, category, tags } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const thread = await Thread.create({
      title,
      description,
      category,
      tags,
      author: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Thread created successfully.",
      thread,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ==============================
// Get All Threads
// ==============================

const getAllThreads = async (req, res) => {

  try {

    const page = parseInt(req.query.page) || 1;

    const limit = 3;

    const search = req.query.search || "";

    const category = req.query.category || "";

    const query = {};

    if (search) {

      query.$or = [

        {
          title: {
            $regex: search,
            $options: "i",
          },
        },

        {
          description: {
            $regex: search,
            $options: "i",
          },
        },

      ];

    }

    if (category) {

      query.category = category;

    }

    const totalThreads =
      await Thread.countDocuments(query);

    const threads = await Thread.find(query)

      .populate("author", "name role")

      .sort({
        createdAt: -1,
      })

      .skip((page - 1) * limit)

      .limit(limit);

    res.status(200).json({

      success: true,

      threads,

      currentPage: page,

      totalPages: Math.ceil(
        totalThreads / limit
      ),

      totalThreads,

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==============================
// Get Single Thread
// ==============================

const getThreadById = async (req, res) => {

  try {

    const thread = await Thread.findById(
      req.params.id
    ).populate(
      "author",
      "name email role"
    );

    if (!thread) {

      return res.status(404).json({

        success: false,

        message: "Thread not found",

      });

    }

    thread.views += 1;

    await thread.save();

    res.status(200).json({

      success: true,

      thread,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==============================
// Update Thread
// ==============================

const updateThread = async (req, res) => {

  try {

    const thread = await Thread.findById(
      req.params.id
    );

    if (!thread) {

      return res.status(404).json({

        success: false,

        message: "Thread not found",

      });

    }

    if (

      thread.author.toString() !==
        req.user._id.toString() &&

      req.user.role !== "admin" &&

      req.user.role !== "moderator"

    ) {

      return res.status(403).json({

        success: false,

        message: "Unauthorized",

      });

    }

    const {
      title,
      description,
      category,
      tags,
    } = req.body;

    thread.title =
      title || thread.title;

    thread.description =
      description ||
      thread.description;

    thread.category =
      category ||
      thread.category;

    thread.tags =
      tags ||
      thread.tags;

    await thread.save();

    res.status(200).json({

      success: true,

      message:
        "Thread updated successfully",

      thread,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==============================
// Delete Thread
// ==============================

const deleteThread = async (req, res) => {

  try {

    const thread = await Thread.findById(
      req.params.id
    );

    if (!thread) {

      return res.status(404).json({

        success: false,

        message: "Thread not found",

      });

    }

    if (

      thread.author.toString() !==
        req.user._id.toString() &&

      req.user.role !== "admin" &&

      req.user.role !== "moderator"

    ) {

      return res.status(403).json({

        success: false,

        message: "Unauthorized",

      });

    }

    await thread.deleteOne();

    res.status(200).json({

      success: true,

      message:
        "Thread deleted successfully",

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

  createThread,

  getAllThreads,

  getThreadById,

  updateThread,

  deleteThread,

};