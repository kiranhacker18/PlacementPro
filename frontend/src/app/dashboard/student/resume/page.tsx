"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Printer, User, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function ResumeWizard() {
    const { user, profile } = useAuth();

    const handlePrint = () => {
        window.print();
    };

    if (!user || !profile) return null;

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between no-print">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                        Resume Wizard
                    </h1>
                    <p className="text-muted-foreground mt-1">Auto-generated layout ready for ATS scanning.</p>
                </div>
                <div className="flex gap-3">
                    <Button onClick={handlePrint} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                </div>
            </div>

            <Card className="border-0 shadow-xl overflow-hidden print:shadow-none print:border-none print:bg-white bg-white dark:bg-slate-900 transition-all">
                {/* Printable Resume Canvas */}
                <div className="p-8 md:p-12 print:p-0 font-sans text-slate-900 dark:text-slate-100 print:text-black resume-canvas bg-white dark:bg-slate-900 print:bg-white">

                    {/* Header */}
                    <div className="border-b-2 border-slate-800 dark:border-slate-300 print:border-black pb-6 mb-6">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight uppercase print:text-black mb-2">{user.name}</h1>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:text-base text-slate-600 dark:text-slate-400 print:text-slate-800">
                            <span className="flex items-center gap-1"><Mail className="h-4 w-4" /> {user.email}</span>
                            <span className="flex items-center gap-1"><Phone className="h-4 w-4" /> +91-9876543210</span>
                            <span className="flex items-center gap-1"><ExternalLink className="h-4 w-4" /> linkedin.com/in/{user.name.toLowerCase().replace(' ', '')}</span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Education */}
                        <section>
                            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 print:text-black mb-4 flex items-center gap-2">
                                Education
                            </h2>
                            <div className="space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-lg print:text-black">Bachelor of Technology in {profile.branch}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 print:text-slate-800">University Institute of Engineering</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="font-medium print:text-black">Graduating {profile.graduationYear}</p>
                                        <p className="text-slate-600 dark:text-slate-400 print:text-slate-800">CGPA: {profile.cgpa}/10</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Technical Skills */}
                        <section>
                            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 print:text-black mb-4">
                                Technical Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {["JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express", "MongoDB", "Python", "SQL", "Git"].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 print:bg-gray-100 rounded-md text-sm font-medium print:text-black border border-slate-200 dark:border-slate-700 print:border-gray-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>

                        {/* Projects */}
                        <section>
                            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 print:text-black mb-4">
                                Projects
                            </h2>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-semibold text-lg print:text-black">AI Placement Predictor</h3>
                                        <span className="text-sm font-medium print:text-black">React, Python, Flask</span>
                                    </div>
                                    <ul className="list-disc list-outside ml-5 space-y-1 text-slate-700 dark:text-slate-300 print:text-slate-800">
                                        <li>Developed a full-stack web application predicting placement success probability with 92% accuracy.</li>
                                        <li>Integrated real-time analytics dashboard for TPO admins using Recharts and React.</li>
                                        <li>Deployed backend on AWS EC2 and frontend on Vercel ensuring 99.9% uptime.</li>
                                    </ul>
                                </div>
                                <div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-semibold text-lg print:text-black">E-Commerce Microservices</h3>
                                        <span className="text-sm font-medium print:text-black">Node.js, Docker, MongoDB</span>
                                    </div>
                                    <ul className="list-disc list-outside ml-5 space-y-1 text-slate-700 dark:text-slate-300 print:text-slate-800">
                                        <li>Architected a scalable microservices backend handling authentication, inventory, and orders.</li>
                                        <li>Implemented message queuing with RabbitMQ for asynchronous processing of email notifications.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </Card>

            <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .resume-canvas, .resume-canvas * {
            visibility: visible;
          }
          .resume-canvas {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
        </div>
    );
}
