"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ClipboardList, Users, Calendar, Plus } from "lucide-react"

// Mock Data
const activeProjects = [
    { id: "P-103", name: "Internal Audit System", status: "On Track", progress: 90, tasks: { total: 45, completed: 40 } },
    { id: "P-105", name: "Q1 Marketing Campaign", status: "Planning", progress: 10, tasks: { total: 12, completed: 1 } },
]

const teamMembers = [
    { name: "Dave C.", role: "Developer", status: "Busy", currentTask: "API Integration" },
    { name: "Eve P.", role: "Designer", status: "Available", currentTask: "-" },
    { name: "Frank G.", role: "QA", status: "Busy", currentTask: "Regression Testing" },
]

export function TeamLeadDashboard() {
    return (
        <div className="space-y-8 fade-in">
            <header className="border-b pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Team Overview</h1>
                    <p className="text-muted-foreground mt-1">Project planning and resource allocation.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Plan
                </Button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Active Projects */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <ClipboardList className="h-5 w-5" /> Active Projects
                    </h2>

                    <div className="grid gap-6">
                        {activeProjects.map((project) => (
                            <Card key={project.id}>
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-lg">{project.name}</CardTitle>
                                            <div className="text-sm text-muted-foreground mt-1">ID: {project.id}</div>
                                        </div>
                                        <Badge variant={project.status === "Planning" ? "secondary" : "default"}>
                                            {project.status}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span>Progress</span>
                                                <span className="font-medium">{project.progress}%</span>
                                            </div>
                                            <Progress value={project.progress} className="h-2" />
                                        </div>

                                        <div className="flex justify-between items-center text-sm text-muted-foreground pt-2 border-t">
                                            <span>{project.tasks.completed}/{project.tasks.total} Tasks Completed</span>
                                            <Button variant="ghost" size="sm" className="h-8">View Board</Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar: Team Availability */}
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Users className="h-5 w-5" /> Team Availability
                    </h2>

                    <Card>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {teamMembers.map((member, i) => (
                                    <div key={i} className="p-4 flex items-center justify-between">
                                        <div>
                                            <div className="font-medium">{member.name}</div>
                                            <div className="text-xs text-muted-foreground">{member.role}</div>
                                        </div>
                                        <div className="text-right">
                                            <Badge variant={member.status === "Busy" ? "destructive" : "outline"} className="mb-1">
                                                {member.status}
                                            </Badge>
                                            <div className="text-[10px] text-muted-foreground max-w-[100px] truncate">
                                                {member.currentTask}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-primary">Upcoming Sprint</h4>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Sprint planning meeting scheduled for tomorrow at 10:00 AM.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
