import { Router } from "express";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../controllers/productController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

let router = Router()

router.get("/", getProducts)
router.get("/:id", getProduct)
router.post("/", protect, authorize("admin", "vendor"), createProduct)
router.put("/:id", protect, authorize("admin", "vendor"), updateProduct)
router.delete("/:id", protect, authorize("admin"), deleteProduct)

export default router

