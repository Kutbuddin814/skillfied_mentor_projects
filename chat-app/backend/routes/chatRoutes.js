const express = require("express");
const router = express.Router();
const Message = require("../models/Message");


// GROUP MESSAGES
router.get("/group/:groupId", async (req, res) => {
  try {
    const messages = await Message.find({
      groupId: req.params.groupId,
    })
      .populate("sender", "name")
      .sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// PRIVATE MESSAGES
router.get("/:user1/:user2", async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        {
          sender: req.params.user1,
          receiver: req.params.user2,
        },
        {
          sender: req.params.user2,
          receiver: req.params.user1,
        },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// SEEN STATUS
router.put("/seen/:id", async (req, res) => {
  try {

    const message =
      await Message.findByIdAndUpdate(
        req.params.id,
        {
          status: "seen",
        },
        { new: true }
      );

    res.json(message);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;