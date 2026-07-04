const Notification = require("../models/Notification");

// ============================
// Get Notifications
// ============================

const getNotifications = async (req, res) => {

  try {

    const notifications = await Notification.find({

      user: req.user._id,

    })

      .populate("sender", "name")

      .populate("thread", "title")

      .sort({

        createdAt: -1,

      });

    res.status(200).json({

      success: true,

      count: notifications.length,

      notifications,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ============================
// Mark Notification Read
// ============================

const markAsRead = async (req, res) => {

  try {

    const notification = await Notification.findById(
      req.params.id
    );

    if (!notification) {

      return res.status(404).json({

        success: false,

        message: "Notification not found",

      });

    }

    notification.read = true;

    await notification.save();

    res.status(200).json({

      success: true,

      message: "Notification Updated",

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

module.exports = {

  getNotifications,

  markAsRead,

};