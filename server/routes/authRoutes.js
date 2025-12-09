import express from "express";
import {
  registerUser,
  loginUser,
  updateProfile,
  updateUsername,
  updatePassword,
  updateAvatar,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/profile", protect, updateProfile); // Protected Route
router.put("/username", protect, updateUsername);
router.put("/password", protect, updatePassword);
router.put("/avatar", protect, updateAvatar);

export default router;
