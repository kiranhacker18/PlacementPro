"use client";

import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Building2, Users, Bell, Search, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DriveManagement() {
    const [loading, setLoading] = useState(false);
    const [checking, setChecking] = useState(false);
    const [eligibleCount, setEligibleCount] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        companyName: "",
        role: "",
        minCgpa: "",
        backlogsAllowed: "0",
        eligibleBranches: "",
        package: "",
        deadline: "",
        description: "",
    });

    const checkEligibility = async () => {
        if (!formData.minCgpa || !formData.eligibleBranches) {
            toast.error("Please fill Min CGPA and Eligible Branches to check count");
            return;
        }
        setChecking(true);
        try {
            const res = await api.get(`/drives/eligible?minCgpa=${formData.minCgpa}&backlogsAllowed=${formData.backlogsAllowed}&eligibleBranches=${formData.eligibleBranches}`);
            setEligibleCount(res.data.count);
        } catch (error) {
            toast.error("Failed to fetch eligible students");
        } finally {
            setChecking(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                ...formData,
                minCgpa: Number(formData.minCgpa),
                backlogsAllowed: Number(formData.backlogsAllowed),
                eligibleBranches: formData.eligibleBranches.split(',').map(b => b.trim())
            };
            await api.post('/drives', payload);
            toast.success("Drive created successfully!");
            setFormData({
                companyName: "", role: "", minCgpa: "", backlogsAllowed: "0", eligibleBranches: "", package: "", deadline: "", description: ""
            });
            setEligibleCount(null);
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to create drive");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Drive Management
                    </h1>
                    <p className="text-muted-foreground mt-1">Create and manage placement drives with the criteria engine.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <Card className="border-0 shadow-sm glass">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-indigo-950 dark:text-white">
                                <Building2 className="h-5 w-5 text-indigo-600" />
                                Create Placement Drive
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Company Name</Label>
                                        <Input required value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Role</Label>
                                        <Input required value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Min CGPA</Label>
                                        <Input type="number" step="0.1" required value={formData.minCgpa} onChange={e => setFormData({ ...formData, minCgpa: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Max Backlogs</Label>
                                        <Input type="number" required value={formData.backlogsAllowed} onChange={e => setFormData({ ...formData, backlogsAllowed: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Eligible Branches (comma separated)</Label>
                                    <Input placeholder="CSE, IT, ECE" required value={formData.eligibleBranches} onChange={e => setFormData({ ...formData, eligibleBranches: e.target.value })} />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Package (CTC)</Label>
                                        <Input placeholder="e.g. 12 LPA" required value={formData.package} onChange={e => setFormData({ ...formData, package: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Application Deadline</Label>
                                        <Input type="datetime-local" required value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                                    <Label>Description</Label>
                                    <Input required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <Button type="button" variant="outline" onClick={checkEligibility} className="flex-1 border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                                        {checking ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                                        Check Eligibility
                                    </Button>
                                    <Button type="submit" disabled={loading} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white">
                                        {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Building2 className="h-4 w-4 mr-2" />}
                                        Create Drive
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <Card className="border-0 shadow-sm bg-gradient-to-br from-indigo-600 to-blue-700 text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-blue-400/20 blur-xl"></div>

                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Criteria Engine
                            </CardTitle>
                            <CardDescription className="text-indigo-100">
                                Instantly check how many students match your drive criteria.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <AnimatePresence mode="wait">
                                    {eligibleCount === null ? (
                                        <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-indigo-200">
                                            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                            <p>Enter criteria and click "Check Eligibility"</p>
                                        </motion.div>
                                    ) : (
                                        <motion.div key="result" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-6">
                                            <div className="relative">
                                                <div className="text-7xl font-extrabold tracking-tighter drop-shadow-md">
                                                    {eligibleCount}
                                                </div>
                                                <div className="text-indigo-200 mt-2 font-medium tracking-wide uppercase text-sm">
                                                    Eligible Students
                                                </div>
                                            </div>
                                            <Button onClick={() => toast.success("Emails dispatched successfully! (Mock)")} className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold w-full">
                                                <Bell className="h-4 w-4 mr-2" />
                                                Notify All Eligible Students
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
