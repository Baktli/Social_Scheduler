import express from "express";
import { generateAuthUrl, syncAccounts } from "../controllers/socialAuthController.js";
import { protect } from "../middlewares/authMiddleware.js";

const socialAuthRouter = express.Router();

socialAuthRouter.get('/:platform/url', protect, generateAuthUrl)
socialAuthRouter.get('/:platform/url', protect, syncAccounts)

export default socialAuthRouter;