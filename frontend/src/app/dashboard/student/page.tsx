"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Award, Briefcase, GraduationCap, Upload, Plus, X } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function StudentProfile() {
    const { user, profile } = useAuth();

    const [skills, setSkills] = useState(["JavaScript", "React", "Node.js", "MongoDB"]);
    const [newSkill, setNewSkill] = useState("");

    const addSkill = () => {
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()]);
            setNewSkill("");
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    const calculateCompletion = () => {
        let score = 40; // Base score for registration
        if (skills.length > 2) score += 20;
        if (profile?.resumeUrl) score += 20;
        if (profile?.projects?.length > 0) score += 20;
        return Math.min(score, 85); // Dummy mock 85% for demo
    };

    if (!user || !profile) return null;

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Career Profile
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage your academic details and skills to stand out.</p>
                </div>
                <div className="flex items-center gap-4 bg-white/50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="text-right">
                        <p className="text-sm font-medium text-slate-500">Profile Strength</p>
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{calculateCompletion()}%</p>
                    </div>
                    <div className="h-12 w-12 rounded-full border-4 border-indigo-100 dark:border-indigo-900 relative flex items-center justify-center overflow-hidden">
                        <div className="absolute bottom-0 left-0 right-0 bg-indigo-500" style={{ height: `${calculateCompletion()}%` }}></div>
                        <span className="relative z-10 text-xs font-bold mix-blend-difference text-white"></span>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Left Column - Academic & Basic */}
                <div className="md:col-span-1 space-y-6">
                    <Card className="glass border-0 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 w-full h-24 bg-gradient-to-r from-indigo-500 to-blue-600"></div>
                        <CardContent className="pt-12 px-6 pb-6 text-center relative z-10">
                            <div className="mx-auto h-24 w-24 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 relative group cursor-pointer transition-transform hover:scale-105">
                                <span className="text-3xl font-bold text-indigo-300">{user.name.charAt(0)}</span>
                                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Upload className="text-white h-6 w-6" />
                                </div>
                            </div>
                            <h2 className="text-xl font-bold">{user.name}</h2>
                            <p className="text-muted-foreground">{profile.branch} • {profile.graduationYear}</p>

                            <div className="mt-6 flex justify-around text-sm border-t border-slate-100 dark:border-slate-800 pt-6">
                                <div>
                                    <p className="text-muted-foreground font-medium">CGPA</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{profile.cgpa}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground font-medium">Backlogs</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{profile.backlogs}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Skills & Experience */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="glass border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-indigo-950 dark:text-white">
                                <Award className="h-5 w-5 text-indigo-600" />
                                Technical Skills
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {skills.map(skill => (
                                    <motion.span
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        key={skill}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800"
                                    >
                                        {skill}
                                        <button onClick={() => removeSkill(skill)} className="hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-full p-0.5 transition-colors">
                                            <X className="h-3 w-3" />
                                        </button>
                                    </motion.span>
                                ))}
                            </div>
                            <div className="flex gap-3">
                                <Input
                                    placeholder="Add a new skill (e.g. Python)"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                                    className="bg-white/50 dark:bg-black/20"
                                />
                                <Button onClick={addSkill} className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-100 dark:hover:bg-indigo-800 shrink-0">
                                    <Plus className="h-4 w-4 mr-2" /> Add
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass border-0 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="flex items-center gap-2 text-indigo-950 dark:text-white">
                                <Briefcase className="h-5 w-5 text-indigo-600" />
                                Projects
                            </CardTitle>
                            <Button onClick={() => toast.success("Feature coming soon!")} variant="outline" size="sm" className="h-8 border-indigo-200 text-indigo-600">
                                <Plus className="h-4 w-4 mr-1" /> New Project
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[1, 2].map((i) => (
                                    <div key={i} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-semibold text-slate-900 dark:text-white">AI Placement Predictor</h4>
                                            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">2023</span>
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                                            Developed a machine learning model using Python and scikit-learn to predict placement probability based on academic scores and skills.
                                        </p>
                                        <div className="flex gap-2">
                                            <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">Python</span>
                                            <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">ML</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
