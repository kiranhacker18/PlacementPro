"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquarePlus, X, Send, Bot, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

type Message = { id: string; text: string; sender: "bot" | "user" };

export function PlacementBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", text: "Hi! I'm PlacementBot. How can I help you today?", sender: "bot" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text: input, sender: "user" };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Automated predefined replies logic
        setTimeout(() => {
            let reply = "I can help you with cutoff queries, interview dates, eligibility rules, and venue updates.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes("cutoff") || lowerInput.includes("cgpa")) {
                reply = "Amazon expects 8.0+ CGPA. Microsoft requires 7.5+ CGPA and no current backlogs.";
            } else if (lowerInput.includes("interview") || lowerInput.includes("date")) {
                reply = "Upcoming Google interviews are scheduled for Oct 15th. Check your Tracker for specifics.";
            } else if (lowerInput.includes("eligibility") || lowerInput.includes("eligible")) {
                reply = "Eligibility depends on the drive criteria set by the TPO. Generally, up to 1 active backlog is allowed for core companies.";
            } else if (lowerInput.includes("venue") || lowerInput.includes("location")) {
                reply = "Most aptitude tests are conducted in Lab Complex A. Interviews are either virtual or in the Placement Cell Conference Rooms.";
            }

            setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: reply, sender: "bot" }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] z-[100] bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-4 flex items-center justify-between text-white shadow-md">
                            <div className="flex items-center gap-2">
                                <div className="bg-white/20 p-1.5 rounded-full backdrop-blur-sm">
                                    <Bot className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold">PlacementBot</h3>
                                    <p className="text-xs text-indigo-100">Online • Virtual Assistant</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="hover:bg-white/20 text-white rounded-full h-8 w-8" onClick={() => setIsOpen(false)}>
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-end gap-2`}>
                                    {msg.sender === "bot" && (
                                        <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                                            <Bot className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                    )}
                                    <div className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${msg.sender === "user"
                                            ? "bg-indigo-600 text-white rounded-br-sm"
                                            : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-sm border border-slate-100 dark:border-slate-700"
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start items-end gap-2">
                                    <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                                        <Bot className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-bl-sm border border-slate-100 dark:border-slate-700 flex gap-1">
                                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
                            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                                <Input
                                    placeholder="Ask about cutoffs, dates, etc..."
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="rounded-full bg-slate-100 dark:bg-slate-900 border-0 focus-visible:ring-indigo-600"
                                />
                                <Button type="submit" size="icon" className="rounded-full bg-indigo-600 hover:bg-indigo-700 shrink-0 shadow-md">
                                    <Send className="h-4 w-4 text-white" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-2xl flex items-center justify-center z-[100] border-4 border-white dark:border-slate-950"
            >
                {isOpen ? <X className="h-6 w-6" /> : <MessageSquarePlus className="h-6 w-6" />}
            </motion.button>
        </>
    );
}
