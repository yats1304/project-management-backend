import { Router } from "express";
import { registerUser, login } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validator.middleware.js";
import {
  userRegistervalidator,
  userLoginValidator,
} from "../validators/index.js";

const router = Router();

router.post("/register", userRegistervalidator(), validate, registerUser);

router.post("/login", userLoginValidator(), validate, login);

export default router;
