import { Router } from "express";

import { userController } from "./user.controller";

const router = Router()

router.post("/",userController.createUser);
router.get("/",userController.getAllUser );
router.get("/:id",userController.getsingleUser);
router.put("/:id",userController.updeteUser);
router.delete("/:id",userController.deleteUser);




export const userRoute = router