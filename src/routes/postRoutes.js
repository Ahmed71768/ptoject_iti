import { Router } from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { upload } from "../utils/upload.js";
import { createPost, getPosts, getPost, updatePost, deletePost } from "../controllers/postController.js";

const router = Router();

router.get("/", getPosts);
router.get("/:id", getPost);

// Auth required for create/update/delete
router.use(protect);
router.post("/", upload.single("image"), createPost);
router.patch("/:id", upload.single("image"), updatePost);
router.delete("/:id", deletePost);

export default router;
