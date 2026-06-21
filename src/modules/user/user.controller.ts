import { Request, Response } from "express";
import httpStatus from "http-status";
import { userService } from "./user.service";



const registerUser = async (req: Request, res: Response) => {
    try {
        const payLoad = req.body;
        const user = await userService.registerUserIntoDB(payLoad);
        res.status(httpStatus.CREATED).json({
            success: true,
            successCode: httpStatus.CREATED,
            message: "User registered Successfully",
            data: { user }
        })
    }
    catch (error) {
        console.log(error);

        res.status(httpStatus.CREATED).json({
            success: false,
            successCode: httpStatus.INTERNAL_SERVER_ERROR,
            message: "Failed to register user",
            error: (error as Error).message
        })
    }
}

export const userController = {
    registerUser
}