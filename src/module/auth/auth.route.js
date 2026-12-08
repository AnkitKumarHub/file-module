import { Router } from "express";
import * as controller from "./auth.controller.js";
import validate from "../../common/middleware/validate.middleware.js";
import RegisterDto from "./dto/register.dto.js";
import { authenticate } from "./auth.middleware.js";
import LoginDto from "./dto/login.dto.js";
import { upload } from "../../common/middleware/multer.middleware.js";

const router = Router();

router.post("/register", validate(RegisterDto), controller.register);

router.post("/login", validate(LoginDto), controller.login);
router.post("/logout", authenticate, controller.logout);

router.get("/me", authenticate, controller.getMe);
// router.get("verify-email/:token", )

router.post('/avatar', authenticate, upload.single('avatar'), controller.uploadAvatar)
// refresh route, refresh token , verify email=> token , forgot pass=> data aayega to uska dto bhi hoga , reset pass=> data aayega + dto 

export default router;
