import { Router } from "express";
import { createUser, getUsers } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

let router = Router()

router.post("/", protect, authorize("admin"), createUser)
router.get("/", protect, authorize("admin"), getUsers)

export default router

