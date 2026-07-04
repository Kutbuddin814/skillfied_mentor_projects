const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    thread: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Thread",
    },

    message: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: [
        "reply",
        "accepted",
        "vote",
        "system",
      ],
      default: "reply",
    },

    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);