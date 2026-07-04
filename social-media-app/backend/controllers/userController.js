const User = require("../models/User");
const Notification = require("../models/Notification");

// @route   PUT /api/users/follow/:id
const followUser = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        const targetUser = await User.findById(req.params.id);

        if (!targetUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isFollowing = currentUser.following.includes(targetUser._id);

        if (isFollowing) {
            // Unfollow Operation
            currentUser.following = currentUser.following.filter(
                (id) => id.toString() !== targetUser._id.toString()
            );
            targetUser.followers = targetUser.followers.filter(
                (id) => id.toString() !== currentUser._id.toString()
            );
        } else {
            // Follow Operation
            currentUser.following.push(targetUser._id);
            targetUser.followers.push(currentUser._id);

            // Trigger Notification Event Stream
            await Notification.create({
                sender: currentUser._id,
                receiver: targetUser._id,
                type: "FOLLOW",
            });
        }

        await currentUser.save();
        await targetUser.save();

        // High-Tier Optimization: Fetch self context with complete nested populates 
        // to pass back straight into the frontend modal wrapper loop seamlessly
        const updatedSelf = await User.findById(req.user.id)
            .select("-password")
            .populate("followers", "name username email followers following")
            .populate("following", "name username email followers following");

        return res.status(200).json(updatedSelf);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// @route   GET /api/users
const getUsers = async (req, res) => {
    try {
        const users = await User.find({
            _id: { $ne: req.user.id }
        }).select("name username email followers following");

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    followUser,
    getUsers
};