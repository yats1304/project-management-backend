import { Router } from "express";
import { registerUser } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validator.middleware.js";
import { userRegistervalidator } from "../validators/index.js";

const router = Router();

router.post("/register", userRegistervalidator(), validate, registerUser);

export default router;
