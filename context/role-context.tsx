"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export type Role = "CEO" | "MANAGER" | "TEAM_LEAD" | "WORKER" | "CLIENT";

interface User {
    name: string;
    role: Role;
    avatar: string;
    email: string;
}

interface RoleContextType {
    role: Role | null;
    user: User | null;
    isLoading: boolean;
    setRole: (role: Role) => void; // Kept for compatibility but should ideally be removed or warn
    signOut: () => Promise<void>;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [role, setRoleState] = useState<Role | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const fetchProfile = async (email: string) => {
            try {
                const { data: profile, error } = await supabase
                    .from('User')
                    .select('*')
                    .eq('email', email)
                    .single();

                if (error) {
                    console.error("Error fetching profile:", error);
                    return;
                }

                if (profile) {
                    setRoleState(profile.role as Role);
                    setUser({
                        name: profile.name,
                        role: profile.role as Role,
                        avatar: profile.avatar || `https://ui-avatars.com/api/?name=${profile.name}&background=random`,
                        email: profile.email
                    });
                }
            } catch (err) {
                console.error("Unexpected error:", err);
            }
        };

        const initAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user?.email) {
                await fetchProfile(session.user.email);
            }
            setIsLoading(false);
        };

        initAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user?.email) {
                await fetchProfile(session.user.email);
            } else {
                setRoleState(null);
                setUser(null);
            }
            setIsLoading(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const setRole = (newRole: Role) => {
        console.warn("setRole is deprecated in real auth mode. Role is determined by the database.");
        // We could optionally update the local state for testing, but better to rely on DB.
        // For now, we'll allow it but it won't persist to DB unless we add that logic.
        setRoleState(newRole);
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        setRoleState(null);
        setUser(null);
    };

    return (
        <RoleContext.Provider value={{ role, user, isLoading, setRole, signOut }}>
            {children}
        </RoleContext.Provider>
    );
};

export const useRole = () => {
    const context = useContext(RoleContext);
    if (!context) {
        throw new Error("useRole must be used within a RoleProvider");
    }
    return context;
};
