"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Users, CheckCircle, AlertCircle } from "lucide-react"

// Mock Data
const pendingProjects = [
    { id: "P-105", name: "Q1 Marketing Campaign", client: "Soylent Corp", budget: "$45k", status: "Pending Assignment" },
]

const teamLeads = [
    { name: "Sarah J.", team: "Frontend", activeTasks: 12, avatar: "https://ui-avatars.com/api/?name=Sarah+J&background=random" },
    { name: "Mike R.", team: "Backend", activeTasks: 8, avatar: "https://ui-avatars.com/api/?name=Mike+R&background=random" },
]

const chatMessages = [
    { sender: "Alice (You)", text: "Updated the roadmap for Q4.", time: "2h ago", self: true },
    { sender: "John (Client)", text: "Looks good. Did the CEO approve?", time: "1h ago", self: false },
    { sender: "Alice (You)", text: "Yes, just got the email.", time: "10m ago", self: true },
]

export function ManagerDashboard() {
    return (
        <div className="space-y-8 fade-in">
            <header className="border-b pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Operational status and team oversight.</p>
                </div>
                <Button>
                    <Users className="mr-2 h-4 w-4" /> Invite Member
                </Button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Approvals & Team */}
                <div className="space-y-8">
                    {/* Pending Approvals / Assignments */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-lg font-semibold">Pending Assignments</CardTitle>
                            {pendingProjects.length > 0 && (
                                <Badge variant="destructive" className="animate-pulse">{pendingProjects.length} New</Badge>
                            )}
                        </CardHeader>
                        <CardContent>
                            {pendingProjects.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No pending requests.</p>
                            ) : (
                                <div className="space-y-4">
                                    {pendingProjects.map((p) => (
                                        <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg bg-secondary/20">
                                            <div>
                                                <h4 className="font-semibold">{p.name}</h4>
                                                <p className="text-xs text-muted-foreground">{p.client} • {p.budget}</p>
                                            </div>
                                            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                                Assign Lead
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Team Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold">Team Leads Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {teamLeads.map((tl, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={tl.avatar} />
                                                <AvatarFallback>TL</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="text-sm font-medium">{tl.name}</div>
                                                <div className="text-xs text-muted-foreground">{tl.team} Team</div>
                                            </div>
                                        </div>
                                        <Badge variant="outline">{tl.activeTasks} Tasks</Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Client Chat */}
                <Card className="h-[500px] flex flex-col">
                    <CardHeader className="border-b">
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" /> Client Chat
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 flex flex-col">
                        <ScrollArea className="flex-1 p-4">
                            <div className="space-y-4">
                                {chatMessages.map((msg, i) => (
                                    <div key={i} className={`flex flex-col ${msg.self ? "items-end" : "items-start"}`}>
                                        <div
                                            className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.self ? "bg-primary text-primary-foreground" : "bg-muted"
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                        <span className="text-[10px] text-muted-foreground mt-1 px-1">{msg.time}</span>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                        <div className="p-4 border-t mt-auto">
                            <div className="flex gap-2">
                                <input
                                    className="flex-1 bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                                    placeholder="Type a message..."
                                />
                                <Button size="icon">
                                    <MessageSquare className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
