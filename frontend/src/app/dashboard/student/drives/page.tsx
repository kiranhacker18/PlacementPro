"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Building2, Calendar as CalIcon, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function DriveFeed() {
    const [drives, setDrives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applyingId, setApplyingId] = useState<string | null>(null);

    useEffect(() => {
        fetchDrives();
    }, []);

    const fetchDrives = async () => {
        try {
            const res = await api.get('/drives');
            setDrives(res.data);
        } catch (error) {
            // Mock data if API fails to assist local dev viewing without db
            setDrives([
                { _id: '1', companyName: 'Google', role: 'Software Engineer', package: '25 LPA', deadline: new Date(Date.now() + 86400000 * 3), description: 'Looking for strong problem solvers proficient in Data Structures.' },
                { _id: '2', companyName: 'Microsoft', role: 'Frontend Engineer', package: '20 LPA', deadline: new Date(Date.now() + 86400000 * 5), description: 'React and Next.js experts needed for core product teams.' },
                { _id: '3', companyName: 'Amazon', role: 'SDE-1', package: '22 LPA', deadline: new Date(Date.now() + 86400000 * 1), description: 'Backend focused role requiring Java and AWS knowledge.' },
            ] as any);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (driveId: string) => {
        setApplyingId(driveId);
        try {
            await api.post(`/applications/${driveId}`);
            toast.success("Successfully applied to the drive!");
            // Change local state to reflect applied
            setDrives(drives.filter((d: any) => d._id !== driveId));
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to apply");
        } finally {
            setApplyingId(null);
        }
    };

    const calculateDaysLeft = (deadline: string | Date) => {
        const diff = new Date(deadline).getTime() - new Date().getTime();
        const days = Math.ceil(diff / (1000 * 3600 * 24));
        return days > 0 ? `${days} days left` : "Expires today";
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Live Drive Feed
                    </h1>
                    <p className="text-muted-foreground mt-1">Discover and apply to placement drives you are eligible for.</p>
                </div>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <Card key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800/50 h-64 border-0" />
                    ))}
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {drives.length === 0 && (
                        <div className="col-span-full py-12 text-center text-muted-foreground">
                            <Building2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                            No new drives available at the moment.
                        </div>
                    )}
                    {drives.map((drive: any, index: number) => (
                        <motion.div
                            key={drive._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="glass-card h-full flex flex-col border border-white/40 dark:border-slate-800 shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Building2 className="h-24 w-24 text-indigo-600 transform translate-x-4 -translate-y-4" />
                                </div>

                                <CardHeader className="pb-4 relative z-10 p-0 mb-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 text-xs font-bold px-3 py-1 rounded-full w-max">
                                            {drive.package || "TBD"}
                                        </div>
                                        <div className="flex items-center text-orange-600 dark:text-orange-400 text-xs font-semibold bg-orange-50 dark:bg-orange-900/30 px-2 py-1 rounded-full">
                                            <Clock className="h-3 w-3 mr-1" />
                                            {calculateDaysLeft(drive.deadline)}
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl font-bold line-clamp-1">{drive.companyName}</CardTitle>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-medium">{drive.role}</p>
                                </CardHeader>

                                <CardContent className="p-0 flex-1 relative z-10">
                                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4">
                                        {drive.description || "Exciting opportunity for fresh graduates to join our dynamic team."}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                        <CalIcon className="h-3 w-3" />
                                        Deadline: {new Date(drive.deadline).toLocaleDateString()}
                                    </div>
                                </CardContent>

                                <CardFooter className="p-0 pt-6 mt-auto relative z-10">
                                    <Button
                                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md group-hover:shadow-indigo-500/25 transition-all"
                                        onClick={() => handleApply(drive._id)}
                                        disabled={applyingId === drive._id}
                                    >
                                        {applyingId === drive._id ? (
                                            "Applying..."
                                        ) : (
                                            <>
                                                <CheckCircle2 className="mr-2 h-4 w-4" /> Apply Now
                                            </>
                                        )}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
