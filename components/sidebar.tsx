"use client";

import React from "react";
import { useRole } from "@/context/role-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Globe,
    Briefcase,
    UserCog,
    LayoutDashboard,
    FolderOpen,
    Users,
    MessageSquare,
    ClipboardList,
    Clock,
    LogOut,
    PlusCircle,
} from "lucide-react";

export function Sidebar() {
    const { role } = useRole();

    const getMenuItems = () => {
        switch (role) {
            case "CEO":
                return [
                    { id: "dashboard", icon: Globe, label: "Global Overview" },
                    { id: "projects", icon: Briefcase, label: "All Projects" },
                    { id: "managers", icon: UserCog, label: "Managers" },
                ];
            case "MANAGER":
                return [
                    { id: "dashboard", icon: LayoutDashboard, label: "My Dashboard" },
                    { id: "projects", icon: FolderOpen, label: "My Projects" },
                    { id: "team_leads", icon: Users, label: "Team Leaders" },
                    { id: "chat", icon: MessageSquare, label: "Client Chat" },
                ];
            case "TEAM_LEAD":
                return [
                    { id: "dashboard", icon: Users, label: "Team Overview" },
                    { id: "planning", icon: ClipboardList, label: "Project Planning" },
                    { id: "capacity", icon: Users, label: "Capacity Planning" },
                ];
            case "WORKER":
                return [
                    { id: "dashboard", icon: ClipboardList, label: "My Tasks" },
                    { id: "timelog", icon: Clock, label: "Time Log" },
                ];
            case "CLIENT":
                return [
                    { id: "dashboard", icon: FolderOpen, label: "My Projects" },
                    { id: "chat", icon: MessageSquare, label: "Manager Chats" },
                ];
            default:
                return [];
        }
    };

    const menuItems = getMenuItems();

    return (
        <aside className="w-64 border-r bg-card flex flex-col shrink-0 transition-all duration-300">
            <div className="p-4 pt-6">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 pl-3">
                    Menu
                </div>
                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <Button
                            key={item.id}
                            variant="ghost"
                            className="w-full justify-start gap-3"
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </Button>
                    ))}
                </nav>
            </div>

            <div className="p-4 mt-auto border-t">
                <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
                    <LogOut className="w-4 h-4" />
                    Log Out
                </Button>
            </div>
        </aside>
    );
}
