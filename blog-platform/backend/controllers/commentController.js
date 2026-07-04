const Comment = require("../models/Comment");


// ADD COMMENT
exports.addComment = async (
  req,
  res
) => {
  try {

    const comment =
      await Comment.create({
        text: req.body.text,
        blog: req.body.blogId,
        user: req.user.id,
      });

    const populatedComment =
      await Comment.findById(
        comment._id
      ).populate(
        "user",
        "name"
      );

    res.status(201).json(
      populatedComment
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET COMMENTS
exports.getComments =
  async (req, res) => {

    try {

      const comments =
        await Comment.find({
          blog:
            req.params.blogId,
        })
          .populate(
            "user",
            "name"
          )
          .sort({
            createdAt: -1,
          });

      res.json(comments);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };


// DELETE COMMENT
exports.deleteComment =
  async (req, res) => {

    try {

      const comment =
        await Comment.findById(
          req.params.id
        );

      if (!comment) {

        return res.status(404).json({
          message:
            "Comment not found",
        });
      }

      if (
        comment.user.toString() !==
        req.user.id
      ) {

        return res.status(403).json({
          message:
            "Unauthorized",
        });
      }

      await comment.deleteOne();

      res.json({
        message:
          "Comment deleted",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });
    }
  };