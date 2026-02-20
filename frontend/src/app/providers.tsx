"use client";

import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

import { PlacementBot } from "@/components/PlacementBot";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <AuthProvider>
                {children}
                <PlacementBot />
                <Toaster position="top-right" />
            </AuthProvider>
        </ThemeProvider>
    );
}
