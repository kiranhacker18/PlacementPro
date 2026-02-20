"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, CheckCircle2, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { motion } from "framer-motion";

export default function TpoDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalDrives: 0,
        selectedStudents: 0,
        placementRate: 0,
    });
    const [branchData, setBranchData] = useState([]);
    const [monthlyData, setMonthlyData] = useState([]);

    useEffect(() => {
        // In a real app, fetch from /api/analytics
        // For MVP, setting mock data to demonstrate the UI
        setStats({
            totalStudents: 1250,
            totalDrives: 45,
            selectedStudents: 850,
            placementRate: 68,
        });

        setBranchData([
            { name: "CSE", placed: 350, total: 400 },
            { name: "IT", placed: 200, total: 250 },
            { name: "ECE", placed: 150, total: 300 },
            { name: "MECH", placed: 100, total: 200 },
            { name: "CIVIL", placed: 50, total: 100 },
        ] as any);

        setMonthlyData([
            { name: "Aug", drives: 2, selected: 15 },
            { name: "Sep", drives: 8, selected: 120 },
            { name: "Oct", drives: 12, selected: 300 },
            { name: "Nov", drives: 15, selected: 250 },
            { name: "Dec", drives: 5, selected: 80 },
            { name: "Jan", drives: 3, selected: 85 },
        ] as any);
    }, []);

    const statCards = [
        { title: "Total Students", value: stats.totalStudents, icon: Users, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
        { title: "Total Drives", value: stats.totalDrives, icon: Building2, color: "text-indigo-600", bg: "bg-indigo-100 dark:bg-indigo-900/30" },
        { title: "Selected Students", value: stats.selectedStudents, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
        { title: "Placement Rate", value: `${stats.placementRate}%`, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100 dark:bg-purple-900/30" },
    ];

    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                            <CardContent className="p-6 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                                    <h3 className="text-3xl font-bold">{stat.value}</h3>
                                </div>
                                <div className={`p-4 rounded-full ${stat.bg}`}>
                                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
                    <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-lg text-slate-700 dark:text-slate-300">Branch-wise Placements</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={branchData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Bar dataKey="total" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Total Students" />
                                        <Bar dataKey="placed" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Placed Students" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
                    <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-lg text-slate-700 dark:text-slate-300">Monthly Drive Statistics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={monthlyData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="left" axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Line yAxisId="left" type="monotone" dataKey="drives" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Drives Hosted" />
                                        <Line yAxisId="right" type="monotone" dataKey="selected" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Students Selected" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
