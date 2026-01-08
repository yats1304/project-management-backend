import { Router } from "express";
import {
  registerUser,
  login,
  logoutUser,
} from "../controllers/auth.controller.js";
import { validate } from "../middleware/validator.middleware.js";
import {
  userRegistervalidator,
  userLoginValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/register", userRegistervalidator(), validate, registerUser);

router.post("/login", userLoginValidator(), validate, login);

router.post("/logout", verifyJWT, logoutUser);

export default router;
