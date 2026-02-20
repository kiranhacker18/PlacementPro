"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, GraduationCap, Building2, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 flex flex-col">
      <header className="px-6 lg:px-14 h-20 flex items-center justify-between border-b border-white/20 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <GraduationCap className="h-8 w-8 text-indigo-600" />
          <span className="font-bold text-2xl tracking-tight text-indigo-950 dark:text-white">PlaceM</span>
        </Link>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-48 flex items-center justify-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4 max-w-4xl"
              >
                <div className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-900/30 px-3 py-1 text-sm text-indigo-600 dark:text-indigo-400 mb-4">
                  🚀 The Future of Campus Placements
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Streamline Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Placement Journey</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
                  The ultimate SaaS platform connecting Students, Placement Officers, and Alumni. Automate drives, schedule interviews, and track career growth seamlessly.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white h-12 px-8 text-lg rounded-full">
                    Start Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-lg rounded-full border-indigo-200">
                    Sign In
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-y border-indigo-100 dark:border-slate-800">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              <motion.div whileHover={{ y: -5 }} className="glass-card p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-indigo-100 dark:bg-indigo-900/50 rounded-full mb-2">
                  <Building2 className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold">TPO Admin</h3>
                <p className="text-muted-foreground">Automate placement drives, instantly filter eligible students, and easily schedule interviews.</p>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="glass-card p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-2">
                  <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Students</h3>
                <p className="text-muted-foreground">Build professional resumes, apply to eligible drives with a click, and track your application status.</p>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="glass-card p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/50 rounded-full mb-2">
                  <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold">Alumni Connect</h3>
                <p className="text-muted-foreground">Post job referrals, offer mentorship slots, and help the next generation of graduates succeed.</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t border-indigo-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-center px-4 md:px-6">
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} PlaceM SaaS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
