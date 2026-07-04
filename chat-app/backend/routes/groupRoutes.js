const express = require("express");
const router = express.Router();

const Group = require("../models/Group");

router.post("/", async (req, res) => {
  try {

    const group = await Group.create({
      name: req.body.name,
      members: req.body.members,
    });

    res.status(201).json(group);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/:userId", async (req, res) => {
  try {

    const groups = await Group.find({
        members: req.params.userId
    }).populate("members", "name");

    res.json(groups);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;