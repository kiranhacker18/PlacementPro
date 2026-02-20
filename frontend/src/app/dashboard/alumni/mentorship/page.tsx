"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock, Calendar as CalIcon, Video, Users, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function MentorshipScheduling() {
    const [slots, setSlots] = useState([
        { id: 1, date: '2025-08-15', startTime: '18:00', endTime: '19:00', status: 'Booked', student: 'John Doe', meetingLink: 'https://meet.google.com/xyz' },
        { id: 2, date: '2025-08-20', startTime: '19:00', endTime: '20:00', status: 'Available', student: '', meetingLink: 'https://zoom.us/j/987' }
    ]);

    const [formData, setFormData] = useState({ date: '', startTime: '', endTime: '', meetingLink: '' });

    const handleAddSlot = (e: React.FormEvent) => {
        e.preventDefault();
        const newSlot = { ...formData, id: Date.now(), status: 'Available', student: '' };
        setSlots([newSlot, ...slots]);
        setFormData({ date: '', startTime: '', endTime: '', meetingLink: '' });
        toast.success("Mentorship slot added!");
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
                    <Card className="glass border-0 shadow-sm">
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
                                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-2">
                                    Add Slot
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-2 space-y-4">
                    {slots.length === 0 ? (
                        <Card className="glass border-0 p-12 text-center text-muted-foreground">
                            You haven't added any mentorship slots yet.
                        </Card>
                    ) : (
                        slots.map((slot, index) => (
                            <motion.div key={slot.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                                <Card className={`glass border-0 shadow-sm ${slot.status === 'Available' ? 'border-l-4 border-l-blue-500 rounded-l-none' : 'border-l-4 border-l-emerald-500 rounded-l-none'}`}>
                                    <CardContent className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                        <div className="flex items-center gap-4 border-r border-slate-100 dark:border-slate-800 pr-6">
                                            <div className={`p-3 rounded-xl ${slot.status === 'Available' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                                                {slot.status === 'Available' ? <Clock className="h-6 w-6" /> : <Users className="h-6 w-6" />}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 font-bold mb-1">
                                                    <CalIcon className="h-4 w-4 text-slate-400" /> {slot.date}
                                                </div>
                                                <div className="text-sm font-medium text-slate-500">{slot.startTime} - {slot.endTime}</div>
                                            </div>
                                        </div>

                                        <div className="flex-1 px-4">
                                            {slot.status === 'Booked' ? (
                                                <div className="flex flex-col gap-1">
                                                    <span className="flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-4 w-4 mr-1" /> Booked by</span>
                                                    <span className="text-lg font-bold text-slate-800 dark:text-slate-100">{slot.student}</span>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Status</span>
                                                    <span className="text-lg font-bold text-slate-800 dark:text-slate-100">Available</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="shrink-0 flex justify-end">
                                            <Button variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50" onClick={() => window.open(slot.meetingLink)}>
                                                <Video className="mr-2 h-4 w-4 text-indigo-500" /> Join Link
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
