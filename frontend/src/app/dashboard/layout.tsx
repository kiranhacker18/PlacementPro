"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, GraduationCap, Building2, Users, LayoutDashboard, FileText, Calendar } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    const getLinks = () => {
        if (!user) return [];
        if (user.role === "Student") {
            return [
                { name: "Overview", path: "/dashboard/student", icon: LayoutDashboard },
                { name: "Drives Feed", path: "/dashboard/student/drives", icon: Building2 },
                { name: "Applications", path: "/dashboard/student/applications", icon: FileText },
                { name: "1-1 Mentorship", path: "/dashboard/student/mentorship", icon: Users },
                { name: "Job Referrals", path: "/dashboard/student/referrals", icon: Users },
                { name: "Resume Wizard", path: "/dashboard/student/resume", icon: FileText },
            ];
        } else if (user.role === "TPO") {
            return [
                { name: "Analytics", path: "/dashboard/tpo", icon: LayoutDashboard },
                { name: "Manage Drives", path: "/dashboard/tpo/drives", icon: Building2 },
                { name: "Interviews", path: "/dashboard/tpo/interviews", icon: Calendar },
                { name: "Students", path: "/dashboard/tpo/students", icon: Users },
            ];
        } else {
            return [
                { name: "Overview", path: "/dashboard/alumni", icon: LayoutDashboard },
                { name: "Referrals", path: "/dashboard/alumni/referrals", icon: FileText },
                { name: "Mentorship", path: "/dashboard/alumni/mentorship", icon: Users },
            ];
        }
    };

    const links = getLinks();

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
                    <Link className="flex items-center gap-2" href="/">
                        <GraduationCap className="h-6 w-6 text-indigo-600" />
                        <span className="font-bold text-xl text-indigo-950 dark:text-white">PlaceM</span>
                    </Link>
                </div>
                <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.path;
                        return (
                            <Link key={link.path} href={link.path}>
                                <span className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 font-medium"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    }`}>
                                    <Icon className="h-5 w-5" />
                                    {link.name}
                                    {isActive && (
                                        <motion.div layoutId="sidebar-active" className="absolute left-0 w-1 h-8 bg-indigo-600 rounded-r-full" />
                                    )}
                                </span>
                            </Link>
                        );
                    })}
                </div>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3 px-3 py-2">
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                {user?.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {user?.role}
                            </p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={logout} className="text-slate-500 hover:text-red-600">
                            <LogOut className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 lg:px-10 shrink-0">
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 capitalize">
                        {pathname.split("/").pop()} Dashboard
                    </h2>
                </header>
                <div className="flex-1 overflow-auto p-6 lg:p-10">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-full"
                    >
                        {children}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
