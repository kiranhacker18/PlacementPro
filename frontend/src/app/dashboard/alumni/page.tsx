"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Users, Briefcase, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function AlumniOverview() {
    const { user, profile } = useAuth();
    const [skillGapData, setSkillGapData] = useState([]);

    useEffect(() => {
        // Mock Data for Skill Gap Analysis Radar Chart
        setTimeout(() => {
            setSkillGapData([
                { subject: 'Algorithms', A: 85, B: 90, fullMark: 100 },
                { subject: 'System Design', A: 60, B: 85, fullMark: 100 },
                { subject: 'UI/UX', A: 70, B: 75, fullMark: 100 },
                { subject: 'Databases', A: 80, B: 70, fullMark: 100 },
                { subject: 'DevOps', A: 50, B: 80, fullMark: 100 },
                { subject: 'Cloud (AWS)', A: 45, B: 85, fullMark: 100 },
            ] as any);
        }, 500);
    }, []);

    if (!user || !profile) return null;

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Welcome, {user.name}
                    </h1>
                    <p className="text-muted-foreground mt-1">Alumni at {profile.currentCompany} • {profile.designation}</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <Card className="glass border-0 shadow-sm relative overflow-hidden h-full">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Users className="h-24 w-24 text-indigo-600" />
                        </div>
                        <CardHeader>
                            <CardTitle className="text-lg">Mentorship Impact</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">12</div>
                            <p className="text-sm text-muted-foreground">Students mentored this year.</p>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <Card className="glass border-0 shadow-sm relative overflow-hidden h-full">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Briefcase className="h-24 w-24 text-blue-600" />
                        </div>
                        <CardHeader>
                            <CardTitle className="text-lg">Job Referrals</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">5</div>
                            <p className="text-sm text-muted-foreground">Active referrals posted.</p>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-1 md:col-span-2">
                    <Card className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white border-0 shadow-sm h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 pb-2 border-b border-indigo-400/30">
                                <TrendingUp className="h-5 w-5" /> Quick Actions
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 pt-4">
                            <Button variant="secondary" className="w-full justify-start text-indigo-700 bg-white hover:bg-slate-100">Post New Referral</Button>
                            <Button variant="outline" className="w-full justify-start text-white border-white/30 hover:bg-white/10">Host Mentorship Session</Button>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Market Intelligence / Skill Gap */}
            <h2 className="text-2xl font-bold pt-6 pb-2 shrink-0">Market Intelligence</h2>
            <div className="grid lg:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
                    <Card className="glass border-0 shadow-sm h-[400px]">
                        <CardHeader>
                            <CardTitle>Skill Gap Analysis: Software Engineer</CardTitle>
                            <CardDescription>Average skills of current students (A) vs Required Industry Standard (B)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={skillGapData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar name="Current Students" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.5} />
                                    <Radar name="Industry Standard" dataKey="B" stroke="#10b981" border-0 fill="#10b981" fillOpacity={0.3} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
                    <Card className="glass border-0 shadow-sm h-[400px]">
                        <CardHeader>
                            <CardTitle>Top Hiring Trends (2025)</CardTitle>
                            <CardDescription>Based on recent successful alumni placements</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">Data Engineering / Cloud</span>
                                        <span className="text-indigo-600 dark:text-indigo-400 font-bold">45% growth</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500 w-[85%] rounded-full"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">Generative AI Integration</span>
                                        <span className="text-blue-600 dark:text-blue-400 font-bold">80% growth</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[95%] rounded-full"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">Full-Stack React/Next.js</span>
                                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Stable</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[70%] rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800/50">
                                <h4 className="font-semibold text-indigo-900 dark:text-indigo-200 mb-1 flex items-center gap-2">
                                    <TrendingUp className="h-4 w-4" /> Recommendation for Alumni
                                </h4>
                                <p className="text-sm text-indigo-700 dark:text-indigo-300">
                                    Host mentorship sessions focusing on Cloud (AWS/Azure) and System Design as students show a 25% gap in these areas compared to industry needs.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
