import { Router } from "express";

import { userController } from "./user.controller";
import auth from "../../middleware/auth";

const router = Router()



router.post("/",userController.createUser);
router.get("/",auth,userController.getAllUser );
router.get("/:id",userController.getsingleUser);
router.put("/:id",userController.updeteUser);
router.delete("/:id",userController.deleteUser);




export const userRoute = router