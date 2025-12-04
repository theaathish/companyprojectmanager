"use client";

import React from "react";
import { useRole, Role } from "@/context/role-context";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Moon, Sun } from "lucide-react";

export function TopNav() {
    const { role, user, signOut } = useRole();
    const { theme, setTheme } = useTheme();

    const roles: Role[] = ["CEO", "MANAGER", "TEAM_LEAD", "WORKER", "CLIENT"];

    return (
        <nav className="h-16 border-b bg-background/95 backdrop-blur flex items-center justify-between px-6 z-30 shrink-0 sticky top-0">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold shadow-sm">
                    S
                </div>
                <span className="font-bold text-xl tracking-tight">Strucureo</span>
            </div>

            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="rounded-full"
                >
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>

                <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <Bell className="w-5 h-5" />
                </Button>

                {user ? (
                    <div className="flex items-center gap-3 pl-4 border-l">
                        <div className="text-right hidden md:block">
                            <div className="text-sm font-semibold leading-none">{user.name}</div>
                            <div className="text-xs text-muted-foreground mt-1 capitalize">
                                {role?.replace("_", " ").toLowerCase()}
                            </div>
                        </div>
                        <Avatar>
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <Button variant="ghost" size="sm" onClick={() => signOut()}>
                            Sign Out
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 pl-4 border-l">
                        <Button variant="ghost" size="sm" asChild>
                            <a href="/login">Sign In</a>
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
}
