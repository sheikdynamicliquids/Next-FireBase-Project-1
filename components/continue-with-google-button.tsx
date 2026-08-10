"use client"
import {Button} from "@/components/ui/button"
import { useAuth } from "@/context/auth";


export default function ContinueWithGoogleButton() {
    const auth = useAuth();
    return (
        <Button onClick={auth?.loginWithGoogle} className="w-full bg-black text-white hover:bg-gray-700 p-5 rounded-md">
            Continue with Google
        </Button>
    )
}