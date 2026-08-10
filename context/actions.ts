"use server"

import { auth } from "@/firebase/server"
import { cookies } from "next/headers";

export const setToken = async ({token, refreshToken} : {token: string, refreshToken: string}) => {
    try {
        const verifiedToken = await auth.verifyIdToken(token);
        if(!verifiedToken) {
            return;
        }
        const userRecord = await auth.getUser(verifiedToken.uid);
        if(process.env.ADMIN_EMAIL === userRecord.email && !userRecord.customClaims?.admin) {
            await auth.setCustomUserClaims(verifiedToken.uid, {admin: true});
        }

        const cookieStore = await cookies()
        cookieStore.set("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production"});
        cookieStore.set("refreshToken", refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production"});

    } catch (error) {
        console.error("Error verifying token:", error);
    }

}


export const removeToken = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("token")
    cookieStore.delete("refreshToken")
}