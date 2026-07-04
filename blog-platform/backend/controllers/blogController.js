const Blog = require("../models/Blog");


// CREATE BLOG
exports.createBlog = async (
  req,
  res
) => {
  try {

    const {
      title,
      content,
    } = req.body;

    const blog =
      await Blog.create({
        title,
        content,
        author: req.user.id,
      });

    res.status(201).json(blog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL BLOGS
exports.getBlogs = async (req, res) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit = 6;

    const search =
      req.query.search || "";

    const totalBlogs =
      await Blog.countDocuments({
        title: {
          $regex: search,
          $options: "i",
        },
      });

    const blogs = await Blog.find({
      title: {
        $regex: search,
        $options: "i",
      },
    })
      .populate(
        "author",
        "name email"
      )
      .sort({
        createdAt: -1,
      })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      blogs,
      totalPages:
        Math.ceil(
          totalBlogs / limit
        ),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SINGLE BLOG
exports.getSingleBlog = async (
  req,
  res
) => {
  try {

    const blog =
      await Blog.findById(
        req.params.id
      ).populate(
        "author",
        "name email"
      );

    if (!blog) {

      return res.status(404).json({
        message:
          "Blog not found",
      });
    }

    res.json(blog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE BLOG
exports.updateBlog = async (
  req,
  res
) => {
  try {

    const blog =
      await Blog.findById(
        req.params.id
      );

    if (!blog) {

      return res.status(404).json({
        message:
          "Blog not found",
      });
    }

    // OWNER CHECK
    if (
      blog.author.toString() !==
      req.user.id
    ) {

      return res.status(403).json({
        message:
          "Unauthorized",
      });
    }

    blog.title =
      req.body.title ||
      blog.title;

    blog.content =
      req.body.content ||
      blog.content;

    const updatedBlog =
      await blog.save();

    res.json(updatedBlog);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE BLOG
exports.deleteBlog = async (
  req,
  res
) => {
  try {

    const blog =
      await Blog.findById(
        req.params.id
      );

    if (!blog) {

      return res.status(404).json({
        message:
          "Blog not found",
      });
    }

    // OWNER CHECK
    if (
      blog.author.toString() !==
      req.user.id
    ) {

      return res.status(403).json({
        message:
          "Unauthorized",
      });
    }

    await blog.deleteOne();

    res.json({
      message:
        "Blog Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};