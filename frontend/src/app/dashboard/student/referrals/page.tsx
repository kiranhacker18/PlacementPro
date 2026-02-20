"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function StudentReferralBoard() {
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReferrals = async () => {
            try {
                const res = await api.get('/alumni/referrals');
                setReferrals(res.data);
            } catch (error) {
                toast.error("Failed to load referrals");
            } finally {
                setLoading(false);
            }
        };
        fetchReferrals();
    }, []);

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Alumni Job Referrals
                    </h1>
                    <p className="text-muted-foreground mt-1">Explore job opportunities shared by our alumni network.</p>
                </div>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="p-12 text-center text-muted-foreground animate-pulse">Loading referrals...</div>
                ) : referrals.length === 0 ? (
                    <div className="p-12 text-center text-muted-foreground">No active referrals at the moment.</div>
                ) : (
                    referrals.map((ref: any, index: number) => (
                        <motion.div key={ref._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                            <Card className="glass border border-white/40 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6 flex flex-col md:flex-row justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                                {ref.company}
                                            </span>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                                Deadline: {new Date(ref.deadline).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{ref.role}</h3>
                                        <p className="text-slate-600 dark:text-slate-300 text-sm mb-2">{ref.description}</p>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">
                                            Posted by: {ref.alumni?.user?.name || 'Alumni'} {ref.alumni?.currentCompany ? `(${ref.alumni.currentCompany})` : ''}
                                        </div>
                                    </div>
                                    <div className="flex flex-col justify-center gap-2 shrink-0">
                                        <Button variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 w-full" onClick={() => window.open(ref.link)}>
                                            <ExternalLink className="mr-2 h-4 w-4" /> View Full Details
                                        </Button>
                                        <Button
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white w-full shadow-md"
                                            onClick={async () => {
                                                try {
                                                    await api.post(`/alumni/referrals/${ref._id}/request`, { message: "I would love to be referred for this position!" });
                                                    toast.success("Referral requested successfully!");
                                                } catch (err: any) {
                                                    toast.error(err.response?.data?.message || "Failed to request referral");
                                                }
                                            }}
                                        >
                                            Request Referral via PlaceM
                                        </Button>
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
