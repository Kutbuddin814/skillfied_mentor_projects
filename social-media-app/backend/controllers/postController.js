const Post = require("../models/Post");
const Notification = require("../models/Notification");

// @route   POST /api/posts
const createPost = async (req, res) => {
    try {
        const post = await Post.create({
            user: req.user.id,
            text: req.body.text,
            image: req.file ? `/uploads/${req.file.filename}` : "",
        });

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// @route   GET /api/posts
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user", "username name")
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// @route   PUT /api/posts/:id/like
const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        const alreadyLiked = post.likes.includes(req.user.id);

        if (alreadyLiked) {
            // Remove the like
            post.likes = post.likes.filter(
                (id) => id.toString() !== req.user.id
            );
        } else {
            // Add the like
            post.likes.push(req.user.id);

            // Generate an in-app notification if you're not liking your own post
            if (post.user.toString() !== req.user.id) {
                await Notification.create({
                    sender: req.user.id,
                    receiver: post.user,
                    type: "LIKE",
                });
            }
        }

       await post.save();

        // 🚀 THE CRITICAL PERMANENT FIX: 
        // Deeply populate BOTH the post author AND the comment author profiles before responding
        const fullyUpdatedPost = await Post.findById(post._id)
            .populate("user", "username name")
            .populate("comments.user", "username name"); // Adds the missing comment author details!

        return res.status(200).json(fullyUpdatedPost);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// @route   GET /api/posts/user/:id
const getUserPosts = async (req, res) => {
    try {
        const posts = await Post.find({
            user: req.params.id,
        })
        .populate("user", "username name")
        .sort({
            createdAt: -1,
        });

        res.json(posts);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
// @route   PUT /api/posts/:id/comment
// @route   PUT /api/posts/:id/comment
// @route   PUT /api/posts/:id/comment
const commentPost = async (req, res) => {
    try {
        const { text } = req.body;
        
        // 1. Structural input guard checks
        if (!text || !text.trim()) {
            return res.status(400).json({ message: "Comment text cannot be empty" });
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // 2. Build comment schema object structure securely
        const newComment = {
            user: req.user.id,
            text: text.trim()
        };

        // Initialize array safely if database collection instantiation gets masked
        if (!post.comments) {
            post.comments = [];
        }

        post.comments.push(newComment);
        await post.save();

        // 3. Populate relational object fields cleanly
        let updatedPost = await Post.findById(post._id)
            .populate("user", "username name");

        // Use a safe try-catch wrapper for comment population just in case model refs vary
        try {
            updatedPost = await updatedPost.populate("comments.user", "username name");
        } catch (populateError) {
            console.error("Non-breaking population failure:", populateError.message);
        }

        // 4. Safe optional Notification delivery execution tracking 
        if (post.user.toString() !== req.user.id) {
            try {
                // Using dynamic check to verify if Notification model is imported/functional
                if (typeof Notification !== 'undefined') {
                    await Notification.create({
                        sender: req.user.id,
                        receiver: post.user,
                        type: "COMMENT", 
                    });
                }
            } catch (notifError) {
                console.log("Notification tracking skipped silently:", notifError.message);
            }
        }

        // 5. Explicitly deliver the successful updated object back to client dashboard loop
        return res.status(200).json(updatedPost);

    } catch (error) {
        // Log the exact internal database error message directly to your terminal logs
        console.error(" CRITICAL BACKEND ERROR DETECTED IN commentPost:", error);
        return res.status(500).json({ message: error.message });
    }
};

// REMEMBER TO EXPORT IT AT THE BOTTOM:
module.exports = {
    createPost,
    getPosts,
    likePost,
    getUserPosts,
    commentPost // <-- Add this to your module.exports object
};