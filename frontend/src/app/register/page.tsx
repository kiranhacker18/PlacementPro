"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "Student",
        // role specific
        rollNumber: "",
        branch: "",
        graduationYear: new Date().getFullYear().toString(),
        cgpa: "",
        employeeId: "",
        currentCompany: "",
        designation: ""
    });

    const { register } = useAuth();
    const router = useRouter();

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload: any = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role
            };

            if (formData.role === "Student") {
                payload.rollNumber = formData.rollNumber;
                payload.branch = formData.branch;
                payload.graduationYear = Number(formData.graduationYear);
                payload.cgpa = Number(formData.cgpa);
            } else if (formData.role === "TPO") {
                payload.employeeId = formData.employeeId;
            } else if (formData.role === "Alumni") {
                payload.branch = formData.branch;
                payload.graduationYear = Number(formData.graduationYear);
                payload.currentCompany = formData.currentCompany;
                payload.designation = formData.designation;
            }

            await register(payload);
            toast.success("Account created successfully");
            router.push("/dashboard");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 p-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="glass-card">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                            Create Account
                        </h1>
                        <p className="text-muted-foreground mt-2">Join the PlaceM network</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" required value={formData.name} onChange={e => handleChange("name", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" required value={formData.email} onChange={e => handleChange("email", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" required value={formData.password} onChange={e => handleChange("password", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                            <Label>Role</Label>
                            <Select value={formData.role} onValueChange={(val) => handleChange("role", val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Student">Student</SelectItem>
                                    <SelectItem value="TPO">TPO</SelectItem>
                                    <SelectItem value="Alumni">Alumni</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Role Specific Fields */}
                        {formData.role === "Student" && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-4 pt-2">
                                <Input placeholder="Roll Number" required value={formData.rollNumber} onChange={e => handleChange("rollNumber", e.target.value)} />
                                <Input placeholder="Branch" required value={formData.branch} onChange={e => handleChange("branch", e.target.value)} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input type="number" placeholder="Grad Year (e.g. 2024)" required value={formData.graduationYear} onChange={e => handleChange("graduationYear", e.target.value)} />
                                    <Input type="number" step="0.01" placeholder="CGPA" required value={formData.cgpa} onChange={e => handleChange("cgpa", e.target.value)} />
                                </div>
                            </motion.div>
                        )}

                        {formData.role === "TPO" && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-2">
                                <Input placeholder="Employee ID" required value={formData.employeeId} onChange={e => handleChange("employeeId", e.target.value)} />
                            </motion.div>
                        )}

                        {formData.role === "Alumni" && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-4 pt-2">
                                <div className="grid grid-cols-2 gap-4">
                                    <Input placeholder="Branch" required value={formData.branch} onChange={e => handleChange("branch", e.target.value)} />
                                    <Input type="number" placeholder="Grad Year" required value={formData.graduationYear} onChange={e => handleChange("graduationYear", e.target.value)} />
                                </div>
                                <Input placeholder="Current Company" required value={formData.currentCompany} onChange={e => handleChange("currentCompany", e.target.value)} />
                                <Input placeholder="Designation" required value={formData.designation} onChange={e => handleChange("designation", e.target.value)} />
                            </motion.div>
                        )}

                        <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-4">
                            Register
                        </Button>
                    </form>

                    <p className="text-center text-sm text-muted-foreground mt-6">
                        Already have an account?{" "}
                        <Link href="/login" className="text-indigo-600 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
