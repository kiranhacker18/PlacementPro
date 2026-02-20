"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, Video, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function SchedulerUI() {
    const [interviews, setInterviews] = useState([]);
    const [students, setStudents] = useState([]);
    const [drives, setDrives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        driveId: '', studentId: '', date: '', startTime: '', endTime: '', meetingLink: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [intRes, drvRes, stuRes] = await Promise.all([
                api.get('/interviews'),
                api.get('/drives'),
                api.get('/students')
            ]);
            setInterviews(intRes.data);
            setDrives(drvRes.data);
            setStudents(stuRes.data);
        } catch (error) {
            toast.error("Failed to load dashboard data");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            // Combine date and time for backend
            const startDateTime = new Date(`${formData.date}T${formData.startTime}`).toISOString();
            const endDateTime = new Date(`${formData.date}T${formData.endTime}`).toISOString();

            await api.post('/interviews', {
                driveId: formData.driveId,
                studentId: formData.studentId,
                startTime: startDateTime,
                endTime: endDateTime,
                meetingLink: formData.meetingLink
            });

            toast.success("Interview scheduled successfully!");
            setShowForm(false);
            fetchData(); // Refresh list
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to schedule interview");
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Scheduled': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200';
            case 'Completed': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200';
            case 'Cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200';
            default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400 border-slate-200';
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Interview Scheduler
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage and track upcoming student interviews.</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
                    {showForm ? <X className="mr-2 h-4 w-4" /> : <Calendar className="mr-2 h-4 w-4" />}
                    {showForm ? "Cancel" : "Schedule New"}
                </Button>
            </div>

            <AnimatePresence mode="wait">
                {showForm && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <Card className="glass border-0 shadow-sm mb-6">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Plus className="h-5 w-5 text-indigo-600" />
                                    Create New Interview Slot
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Select Drive</Label>
                                            <select required value={formData.driveId} onChange={e => setFormData({ ...formData, driveId: e.target.value })} className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300">
                                                <option value="" disabled>Select a drive...</option>
                                                {drives.map((d: any) => (
                                                    <option key={d._id} value={d._id}>{d.companyName} - {d.role}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Select Student</Label>
                                            <select required value={formData.studentId} onChange={e => setFormData({ ...formData, studentId: e.target.value })} className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300">
                                                <option value="" disabled>Select a student...</option>
                                                {students.map((s: any) => (
                                                    <option key={s._id} value={s._id}>{s.user?.name} ({s.rollNumber})</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label>Date</Label>
                                            <Input type="date" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Start Time</Label>
                                            <Input type="time" required value={formData.startTime} onChange={e => setFormData({ ...formData, startTime: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>End Time</Label>
                                            <Input type="time" required value={formData.endTime} onChange={e => setFormData({ ...formData, endTime: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Meeting Link (Optional)</Label>
                                        <Input type="url" placeholder="https://meet.google.com/..." value={formData.meetingLink} onChange={e => setFormData({ ...formData, meetingLink: e.target.value })} />
                                    </div>
                                    <div className="pt-2">
                                        <Button type="submit" disabled={submitting} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                                            {submitting ? "Scheduling..." : "Confirm Schedule"}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <Card className="glass border-0 shadow-sm">
                <CardContent className="p-0">
                    {loading ? (
                        <div className="p-12 text-center text-muted-foreground animate-pulse">Loading schedule...</div>
                    ) : (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {interviews.map((interview: any, index) => (
                                <motion.div
                                    key={interview._id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="hidden sm:flex h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                                            {interview?.student?.user?.name?.charAt(0) || '?'}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{interview?.student?.user?.name || 'Unknown'} <span className="text-sm font-normal text-muted-foreground">({interview?.student?.rollNumber || 'N/A'})</span></h3>
                                            <p className="text-indigo-600 dark:text-indigo-400 font-medium">{interview?.drive?.companyName || 'Unknown Drive'} - {interview?.drive?.role || ''}</p>
                                            <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                                                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {new Date(interview.startTime).toLocaleDateString()} {new Date(interview.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(interview.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:items-end gap-3 shrink-0">
                                        <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(interview.status)}`}>
                                            {interview.status}
                                        </span>
                                        {interview.status === 'Scheduled' && interview.meetingLink && (
                                            <Button variant="outline" size="sm" className="w-full sm:w-auto text-indigo-600 border-indigo-200 hover:bg-indigo-50" onClick={() => window.open(interview.meetingLink)}>
                                                <Video className="mr-2 h-4 w-4" /> Join Meeting
                                            </Button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                            {interviews.length === 0 && (
                                <div className="p-12 text-center text-muted-foreground">No interviews scheduled yet.</div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
