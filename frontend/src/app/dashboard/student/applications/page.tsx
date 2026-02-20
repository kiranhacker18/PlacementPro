"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Calendar, MonitorPlay, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function ApplicationTracker() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await api.get('/applications/my');
            setApplications(res.data);
        } catch (error) {
            // Mock data
            setApplications([
                { _id: '1', drive: { companyName: 'Microsoft', role: 'Frontend Engineer' }, status: 'Aptitude', appliedAt: new Date(Date.now() - 86400000 * 5) },
                { _id: '2', drive: { companyName: 'Amazon', role: 'SDE-1' }, status: 'Interview Scheduled', appliedAt: new Date(Date.now() - 86400000 * 10) },
                { _id: '3', drive: { companyName: 'Google', role: 'SWE' }, status: 'Selected', appliedAt: new Date(Date.now() - 86400000 * 20) },
                { _id: '4', drive: { companyName: 'Meta', role: 'React Developer' }, status: 'Applied', appliedAt: new Date(Date.now() - 86400000 * 1) },
            ] as any);
        } finally {
            setLoading(false);
        }
    };

    const workflowSteps = ['Applied', 'Aptitude', 'Cleared', 'Interview Scheduled', 'Selected'];

    const getStepStatus = (currentStatus: string, stepIndex: number) => {
        const currentIndex = workflowSteps.indexOf(currentStatus);
        if (currentStatus === 'Rejected') {
            return stepIndex === 0 ? 'completed' : 'rejected';
        }
        if (stepIndex < currentIndex) return 'completed';
        if (stepIndex === currentIndex) return 'active';
        return 'pending';
    };

    const getStepIcon = (step: string) => {
        switch (step) {
            case 'Applied': return <CheckCircle2 className="h-5 w-5" />;
            case 'Aptitude': return <MonitorPlay className="h-5 w-5" />;
            case 'Cleared': return <CheckCircle2 className="h-5 w-5" />;
            case 'Interview Scheduled': return <Calendar className="h-5 w-5" />;
            case 'Selected': return <Users className="h-5 w-5" />;
            default: return <Circle className="h-5 w-5" />;
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                    Application Tracker
                </h1>
                <p className="text-muted-foreground mt-1">Track the progress of your ongoing and past applications.</p>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="p-12 text-center text-muted-foreground animate-pulse">Loading tracker...</div>
                ) : applications.length === 0 ? (
                    <Card className="glass border-0 p-12 text-center text-muted-foreground">
                        You haven't applied to any drives yet.
                    </Card>
                ) : (
                    applications.map((app: any, index) => (
                        <motion.div
                            key={app._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="glass border-0 shadow-sm overflow-hidden">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{app.drive.companyName}</h3>
                                            <p className="text-indigo-600 dark:text-indigo-400 font-medium">{app.drive.role}</p>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${app.status === 'Selected' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                            }`}>
                                            {app.status}
                                        </div>
                                    </div>

                                    {/* Progress Bar Workflow */}
                                    <div className="relative pt-2">
                                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-slate-100 dark:bg-slate-800">
                                            <div style={{ width: `${Math.max(10, (workflowSteps.indexOf(app.status) / (workflowSteps.length - 1)) * 100)}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${app.status === 'Rejected' ? 'bg-red-500' : 'bg-indigo-500'}`}></div>
                                        </div>

                                        <div className="flex justify-between text-xs sm:text-sm pt-2">
                                            {workflowSteps.map((step, idx) => {
                                                const status = getStepStatus(app.status, idx);
                                                const isRejected = app.status === 'Rejected' && idx > 0;
                                                if (isRejected) return null; // Don't show further steps if rejected

                                                return (
                                                    <div key={step} className={`flex flex-col items-center max-w-[80px] sm:max-w-none text-center gap-1 ${status === 'completed' ? 'text-indigo-600 dark:text-indigo-400 font-medium' :
                                                            status === 'active' ? 'text-blue-600 dark:text-blue-400 font-bold' :
                                                                status === 'rejected' ? 'text-red-500 font-bold' :
                                                                    'text-slate-400 dark:text-slate-600'
                                                        }`}>
                                                        <div className={`p-2 rounded-full ${status === 'completed' ? 'bg-indigo-100 dark:bg-indigo-900/50' :
                                                                status === 'active' ? 'bg-blue-100 dark:bg-blue-900/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]' :
                                                                    'bg-slate-100 dark:bg-slate-800'
                                                            }`}>
                                                            {getStepIcon(step)}
                                                        </div>
                                                        <span className="hidden sm:block leading-tight">{step}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
