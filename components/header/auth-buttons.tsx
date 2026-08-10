"use client";

import { useAuth } from "@/context/auth";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import Image from "next/image";

export default function AuthButtons() {
  const { currentUser, loading, logout } = useAuth();

  if (loading) {
    return <div className="w-20 h-8" />;
  }

  if (!currentUser) {
    return (
      <div className="flex gap-2 items-center">
        <Link
          href="/login"
          className="uppercase tracking-widest hover:underline"
        >
          Login
        </Link>

        <div className="w-[1px] h-8 bg-white/50" />

        <Link
          href="/register"
          className="uppercase tracking-widest hover:underline"
        >
          SignUp
        </Link>
      </div>
    );
  }

  const initial =
    currentUser.displayName?.charAt(0) ||
    currentUser.email?.charAt(0) ||
    "?";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
          <Avatar>
            {currentUser.photoURL ? (
              <Image
                src={currentUser.photoURL}
                alt="User Avatar"
                width={70}
                height={70}
              />
            ) : (
              <AvatarFallback>{initial}</AvatarFallback>
            )}
          </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div>{currentUser.displayName}</div>
            <div className="font-normal text-xs">
              {currentUser.email}
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem>
            <Link href="/account">My Account</Link>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <Link href="/admin-dashboard">Admin Dashboard</Link>
          </DropdownMenuItem>

          <DropdownMenuItem onClick={logout}>
            LogOut
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}