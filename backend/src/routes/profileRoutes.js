import { Router } from "express";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { uploadAvatar } from "../middleware/upload.js";
import { protect } from "../middleware/authMiddleware.js";
import { updateAvatar, deleteAvatar } from "../controllers/profileController.js";

const router = Router();

router.post("/avatar", protect, uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", protect, deleteAvatar);

export default router;
