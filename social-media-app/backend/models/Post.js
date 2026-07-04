const mongoose = require("mongoose");

// Explicitly register a child subdocument schema structure for replies
const commentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // This must match your User model string exactly
        required: true
    },
    text: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true // Gives you automatic createdAt dates for comments
});

const postSchema = new mongoose.Schema(
{
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: ""
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    //  CRITICAL FIX: Ensure comments is explicitly mapped as an array of our sub-schema
    comments: [commentSchema] 
},
{
    timestamps: true
});

module.exports = mongoose.model("Post", postSchema);