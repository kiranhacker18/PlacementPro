"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock, Calendar as CalIcon, Video, Users, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function MentorshipScheduling() {
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ date: '', startTime: '', endTime: '', meetingLink: '' });

    useEffect(() => {
        fetchSlots();
    }, []);

    const fetchSlots = async () => {
        try {
            const res = await api.get('/alumni/mentorships');
            setSlots(res.data);
        } catch (error) {
            toast.error("Failed to load mentorship slots");
        } finally {
            setLoading(false);
        }
    };

    const handleAddSlot = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Combine date and time strings into proper Date objects
            const startDateTime = new Date(`${formData.date}T${formData.startTime}:00`);
            const endDateTime = new Date(`${formData.date}T${formData.endTime}:00`);

            await api.post('/alumni/mentorships', {
                startTime: startDateTime,
                endTime: endDateTime,
                meetingLink: formData.meetingLink
            });

            toast.success("Mentorship slot added!");
            setFormData({ date: '', startTime: '', endTime: '', meetingLink: '' });
            fetchSlots();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to add slot");
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Mentorship Hours
                    </h1>
                    <p className="text-muted-foreground mt-1">Set available hours for students to book 1-on-1 sessions.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-6">
                    <Card className="glass border-0 shadow-sm sticky top-6">
                        <CardHeader>
                            <CardTitle className="text-lg">Add Availability</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleAddSlot} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Date</Label>
                                    <Input type="date" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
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
                                    <Label>Meeting Link</Label>
                                    <Input type="url" placeholder="https://meet.google.com/..." required value={formData.meetingLink} onChange={e => setFormData({ ...formData, meetingLink: e.target.value })} />
                                </div>
                                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-2 shadow-md">
                                    Publish Slot
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-2 space-y-4">
                    {loading ? (
                        <div className="p-12 text-center text-muted-foreground animate-pulse">Loading slots...</div>
                    ) : slots.length === 0 ? (
                        <Card className="glass border-0 p-12 text-center text-muted-foreground">
                            You haven't added any mentorship slots yet.
                        </Card>
                    ) : (
                        slots.map((slot: any, index: number) => (
                            <motion.div key={slot._id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                                <Card className={`glass border-0 shadow-sm ${slot.status === 'Available' ? 'border-l-4 border-l-blue-500 rounded-l-none' : 'border-l-4 border-l-emerald-500 rounded-l-none'}`}>
                                    <CardContent className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                        <div className="flex items-center gap-4 border-r border-slate-100 dark:border-slate-800 pr-6 w-full sm:w-auto">
                                            <div className={`p-3 rounded-xl shrink-0 ${slot.status === 'Available' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                                                {slot.status === 'Available' ? <Clock className="h-6 w-6" /> : <Users className="h-6 w-6" />}
                                            </div>
                                            <div className="min-w-[120px]">
                                                <div className="flex items-center gap-2 font-bold mb-1">
                                                    <CalIcon className="h-4 w-4 text-slate-400 shrink-0" /> {new Date(slot.startTime).toLocaleDateString()}
                                                </div>
                                                <div className="text-sm font-medium text-slate-500 flex flex-col sm:flex-row sm:gap-1">
                                                    <span>{new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    <span className="hidden sm:inline">-</span>
                                                    <span>{new Date(slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-1 px-0 sm:px-4">
                                            {slot.status === 'Booked' ? (
                                                <div className="flex flex-col gap-1">
                                                    <span className="flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-4 w-4 mr-1" /> Reserved by</span>
                                                    <span className="text-lg font-bold text-slate-800 dark:text-slate-100">{slot.student?.user?.name || 'Unknown Student'}</span>
                                                    <span className="text-xs text-slate-500">{slot.student?.user?.email}</span>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Status</span>
                                                    <span className="text-lg font-bold text-slate-800 dark:text-slate-100">Available</span>
                                                    <span className="text-xs text-slate-500 invisible">Placeholder</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="shrink-0 flex justify-end">
                                            <Button variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50" onClick={() => window.open(slot.meetingLink)}>
                                                <Video className="mr-2 h-4 w-4 text-indigo-500" /> Host Link
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
