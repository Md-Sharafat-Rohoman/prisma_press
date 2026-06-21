import bcrypt from "bcryptjs";
import config from "../../config";
import { prisma } from "../../lib/prisma";
import { RegisterUserPayload } from "./user.interface";




const registerUserIntoDB = async (payLoad: RegisterUserPayload) => {
    const { name, email, password, profilePhoto } = payLoad;
    const isUserExists = await prisma.user.findUnique({
        where: { email }
    })
    if (isUserExists) {
        throw new Error("User with this email already exists");
    }
    const hashPassword = await bcrypt.hash(password, Number(config.bcrypt_salt_rounds))
    const createdUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashPassword,

        }
    })
    const profile = await prisma.profile.create({
        data: {
            userId: createdUser.id,
            profilePhoto
        }
    })

    const user = await prisma.user.findUnique({
        where: {
            id: createdUser.id,
            email: createdUser.email || email
        },
        omit: {
            password: true
        },
        include: {
            profile: true
        }
    })
    return user;
}

export const userService = {
    registerUserIntoDB,
}