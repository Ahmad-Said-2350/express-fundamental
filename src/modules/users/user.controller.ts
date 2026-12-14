import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async(req:Request, res: Response)=> {
    try {

const result = await userService.createUserIntoDB(req.body)

    res.status(201).json({
    success:true,
    message:"user created",
    data: result.rows[0],
});


    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

};

const getAllUser = async (req: Request, res: Response) => {
try {
    const result = await userService.getAllUserFromDB()
    // console.log(result);
    res.status(200).json({
    success: true,
    message: "Users retrived successfully!",
    data: result.rows,

    });

} catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}
}

const getsingleUser = async(req:Request, res: Response)=> {

    try {
        const {id} = req.params;
        const result = await userService.getSingleUserFromDB(id as string)
    if (result.rowCount === 0) {
    res.status(404).json({
        success: false,
        message: "User not found!!",
    });
    
    }



        res.status(200).json({
    success: true,
    message: "single User retrived successfully!",
    data: result.rows[0],
    });

    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

}

const updeteUser = async(req:Request, res: Response)=> {

    try{
        const { id } = req.params;
        const result = await userService.updeteUserFromDB(req.body,id as string)
    

    if (result.rowCount === 0) {
    res.status(404).json({
        success: false,
        message: "User not found!!",
    });
    
    }

    res.status(200).json({
    success: true,
    message: "User updated successfully!",
    data: result.rows[0],
    });


    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

}

const deleteUser = async(req:Request, res: Response)=> {

    try{
        const { id } = req.params;

        const result = await userService.deleteUserFromDB(id as string)
    
    if (result.rowCount === 0) {
    res.status(404).json({
        success: false,
        message: "User not found!!",
    });

    }




    res.status(200).json({
    success: true,
    message: "User deleted successfully!",
      // data: result.rows[0],
    });


    
    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

}




export const userController = {
    createUser,
    getAllUser,
    getsingleUser,
    updeteUser,
    deleteUser
}