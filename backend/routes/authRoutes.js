
import {Router} from "express";
import { testup , SignUp, login } from "../controllers/authController.js";
import { authRequired } from "../middleware/auth.js";

// Router ah express kitta irundhu call paniukeee :
const router = Router();

router.get("/",authRequired, testup);
router.post("/signup" , SignUp)
router.post("/login" , login )

export default router;

