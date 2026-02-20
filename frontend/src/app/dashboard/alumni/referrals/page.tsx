"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, Send, Plus, ExternalLink, Users, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function JobReferralBoard() {
    const [showForm, setShowForm] = useState(false);
    const [referrals, setReferrals] = useState([]);
    const [requests, setRequests] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        company: '', role: '', description: '', deadline: '', link: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [refRes, reqRes] = await Promise.all([
                api.get('/alumni/referrals'),
                api.get('/alumni/referrals/requests')
            ]);
            setReferrals(refRes.data);
            setRequests(reqRes.data);
        } catch (error) {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/alumni/referrals', formData);
            toast.success("Job referral posted successfully!");
            setShowForm(false);
            setFormData({ company: '', role: '', description: '', deadline: '', link: '' });
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to post referral");
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdateRequestStatus = async (requestId: string, status: string) => {
        try {
            await api.put(`/alumni/referrals/requests/${requestId}`, { status });
            toast.success(`Request marked as ${status}`);
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to update request");
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Referred': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200';
            case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200';
            default: return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200';
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Referrals Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage jobs you posted and handle internal student requests.</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
                    {showForm ? <Briefcase className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                    {showForm ? "Back to Dashboard" : "Post Opportunity"}
                </Button>
            </div>

            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div key="form" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <Card className="glass border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Send className="h-5 w-5 text-indigo-600" />
                                    Post a New Opportunity
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Company Name</Label>
                                            <Input required value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Role / Job Title</Label>
                                            <Input required value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Apply Link (Careers page or equivalent)</Label>
                                        <Input type="url" required value={formData.link} onChange={e => setFormData({ ...formData, link: e.target.value })} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Deadline</Label>
                                            <Input type="date" required value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Description / Requirements</Label>
                                        <Input required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                    </div>
                                    <div className="pt-2 flex justify-end gap-3">
                                        <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                                        <Button type="submit" disabled={submitting} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                                            {submitting ? "Posting..." : "Post Opportunity"}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div key="tabs" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Tabs defaultValue="my-posts" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-6">
                                <TabsTrigger value="my-posts" className="flex items-center gap-2">
                                    <Briefcase className="h-4 w-4" /> Opportunities Board
                                </TabsTrigger>
                                <TabsTrigger value="requests" className="flex items-center gap-2">
                                    <Users className="h-4 w-4" />
                                    Internal Requests
                                    {requests.filter((r: any) => r.status === 'Pending').length > 0 && (
                                        <span className="ml-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                                            {requests.filter((r: any) => r.status === 'Pending').length}
                                        </span>
                                    )}
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="my-posts" className="space-y-4">
                                {loading ? (
                                    <div className="p-12 text-center text-muted-foreground animate-pulse">Loading referrals...</div>
                                ) : referrals.length === 0 ? (
                                    <div className="p-12 text-center text-muted-foreground">No referrals posted yet. You can be the first!</div>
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
                                                            <span className="text-sm text-slate-500 dark:text-slate-400">Deadline: {new Date(ref.deadline).toLocaleDateString()}</span>
                                                        </div>
                                                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{ref.role}</h3>
                                                        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{ref.description}</p>
                                                    </div>
                                                    <div className="flex flex-col justify-center shrink-0">
                                                        <Button variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30" onClick={() => window.open(ref.link)}>
                                                            View External Link <ExternalLink className="ml-2 h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    ))
                                )}
                            </TabsContent>

                            <TabsContent value="requests" className="space-y-4">
                                {loading ? (
                                    <div className="p-12 text-center text-muted-foreground animate-pulse">Loading requests...</div>
                                ) : requests.length === 0 ? (
                                    <div className="p-12 text-center text-muted-foreground">No students have requested referrals from you yet.</div>
                                ) : (
                                    <div className="grid gap-4">
                                        {requests.map((req: any, index: number) => (
                                            <motion.div key={req._id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}>
                                                <Card className="glass flex flex-col sm:flex-row items-center justify-between p-5 gap-4">
                                                    <div className="flex items-start gap-4">
                                                        <div className="hidden sm:flex h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                                                            {req.student?.user?.name?.charAt(0) || '?'}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-lg">{req.student?.user?.name || 'Unknown Student'}</h3>
                                                            <p className="text-sm text-muted-foreground mb-1">{req.student?.user?.email}</p>
                                                            <div className="flex flex-wrap items-center gap-2 mt-2">
                                                                <span className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded">
                                                                    Requested for: <b>{req.jobReferral?.role} @ {req.jobReferral?.company}</b>
                                                                </span>
                                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusStyle(req.status)}`}>
                                                                    {req.status}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col gap-2 shrink-0 min-w-[140px]">
                                                        {req.status === 'Pending' ? (
                                                            <>
                                                                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white w-full" onClick={() => handleUpdateRequestStatus(req._id, 'Referred')}>
                                                                    <Check className="mr-2 h-4 w-4" /> Mark Referred
                                                                </Button>
                                                                <Button size="sm" variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-900/20" onClick={() => handleUpdateRequestStatus(req._id, 'Rejected')}>
                                                                    <X className="mr-2 h-4 w-4" /> Reject
                                                                </Button>
                                                            </>
                                                        ) : (
                                                            <div className="text-center text-sm text-slate-500 py-2 border border-dashed rounded-md dark:border-slate-700">
                                                                Action Taken
                                                            </div>
                                                        )}
                                                    </div>
                                                </Card>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </TabsContent>
                        </Tabs>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
