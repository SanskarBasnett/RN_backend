const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
  updateProfileImage,
} = require("../controllers/user.controller");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/multerMiddleware");

// Public routes
router.post("/register", upload.single("profileImage"), register);
router.post("/login", login);

// Protected routes — require valid JWT in Authorization header
router.get("/profile", protect, getProfile);
router.put("/profile/image", protect, upload.single("profileImage"), updateProfileImage);

module.exports = router;
