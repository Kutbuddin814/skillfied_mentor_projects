const express =
  require("express");

const router =
  express.Router();

const authMiddleware =
  require(
    "../middleware/authMiddleware"
  );

const {
  addComment,
  getComments,
  deleteComment,
} = require(
  "../controllers/commentController"
);


// ADD COMMENT
router.post(
  "/",
  authMiddleware,
  addComment
);


// GET COMMENTS
router.get(
  "/:blogId",
  getComments
);


// DELETE COMMENT
router.delete(
  "/:id",
  authMiddleware,
  deleteComment
);

module.exports = router;