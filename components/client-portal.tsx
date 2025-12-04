"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, FileText, MessageSquare } from "lucide-react"

import { CreateProjectDialog } from "@/components/create-project-dialog"

// Mock Data
const clientProjects = [
    { id: "P-101", name: "Alpha Website Redesign", status: "Active", progress: 65, nextMilestone: "Design Review (Oct 15)" },
    { id: "P-105", name: "Q1 Marketing Campaign", status: "Pending Approval", progress: 0, nextMilestone: "-" },
]

export function ClientPortal() {
    return (
        <div className="space-y-8 fade-in">
            <header className="border-b pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Client Portal</h1>
                    <p className="text-muted-foreground mt-1">Track your projects and request new work.</p>
                </div>
                <CreateProjectDialog />
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {clientProjects.map((project) => (
                    <Card key={project.id}>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-xl">{project.name}</CardTitle>
                                <Badge variant={project.status === "Active" ? "default" : "secondary"}>
                                    {project.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Progress</span>
                                    <span className="font-medium">{project.progress}%</span>
                                </div>
                                <div className="w-full bg-secondary rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                </div>

                                <div className="pt-4 border-t flex justify-between items-center">
                                    <div className="text-sm">
                                        <span className="text-muted-foreground block text-xs">Next Milestone</span>
                                        <span className="font-medium">{project.nextMilestone}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm">
                                            <FileText className="h-4 w-4 mr-2" /> Files
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            <MessageSquare className="h-4 w-4 mr-2" /> Chat
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
