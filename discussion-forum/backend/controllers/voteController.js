const Vote = require("../models/Vote");
const Thread = require("../models/Thread");

const voteThread = async (req, res) => {
  try {
    const { type } = req.body;

    const thread = await Thread.findById(req.params.id);

    if (!thread) {
      return res.status(404).json({
        success: false,
        message: "Thread not found",
      });
    }

    const existingVote = await Vote.findOne({
      user: req.user._id,
      thread: req.params.id,
    });

    if (existingVote) {
      // Remove previous vote
      if (existingVote.type === "upvote") thread.upvotes--;
      else thread.downvotes--;

      if (existingVote.type === type) {
        await existingVote.deleteOne();
        await thread.save();

        return res.json({
          success: true,
          message: "Vote removed",
        });
      }

      existingVote.type = type;
      await existingVote.save();
    } else {
      await Vote.create({
        user: req.user._id,
        thread: req.params.id,
        type,
      });
    }

    if (type === "upvote") thread.upvotes++;
    else thread.downvotes++;

    await thread.save();

    res.json({
      success: true,
      upvotes: thread.upvotes,
      downvotes: thread.downvotes,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  voteThread,
};