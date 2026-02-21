"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Calendar as CalIcon, Users, Building } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function StudentMentorship() {
    const [slots, setSlots] = useState([]);
    const [myBookings, setMyBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSlots();
    }, []);

    const fetchSlots = async () => {
        try {
            const res = await api.get('/alumni/mentorships');
            const allSlots = res.data;
            setSlots(allSlots);
        } catch (error) {
            toast.error("Failed to load mentorship slots");
        } finally {
            setLoading(false);
        }
    };

    const handleBookSlot = async (slotId: string) => {
        try {
            await api.put(`/alumni/mentorships/${slotId}/book`);
            toast.success("Mentorship session booked!");
            fetchSlots(); // Refresh the list
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to book slot");
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        1-on-1 Mentorship
                    </h1>
                    <p className="text-muted-foreground mt-1">Book personalized sessions with our trusted Alumni network.</p>
                </div>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="p-12 text-center text-muted-foreground animate-pulse">Loading available sessions...</div>
                ) : slots.length === 0 ? (
                    <Card className="glass border-0 p-12 text-center text-muted-foreground shadow-sm">
                        No mentorship slots are currently available. Check back soon!
                    </Card>
                ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                        {slots.map((slot: any, index: number) => (
                            <motion.div key={slot._id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}>
                                <Card className="glass border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-all">
                                    <CardContent className="p-5 flex flex-col gap-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center">
                                                    {slot.alumni?.user?.name?.charAt(0) || 'A'}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
                                                        {slot.alumni?.user?.name || 'Alumni'}
                                                    </h3>
                                                    <p className="text-sm text-slate-500 flex items-center gap-1">
                                                        <Building className="h-3 w-3" /> {slot.alumni?.currentCompany || 'Industry Professional'}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-xs px-2 py-1 rounded-full font-medium">
                                                Available
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                            <div className="flex items-center gap-2">
                                                <CalIcon className="h-4 w-4 text-slate-400" />
                                                <span className="text-sm font-medium">{new Date(slot.startTime).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-slate-400" />
                                                <span className="text-sm font-medium">
                                                    {new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        </div>

                                        <Button
                                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                                            onClick={() => handleBookSlot(slot._id)}
                                        >
                                            Book This Session
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
