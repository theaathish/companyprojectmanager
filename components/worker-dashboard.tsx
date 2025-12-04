"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, PlayCircle, PauseCircle } from "lucide-react"

// Mock Data
const myTasks = [
    { id: "T-101", title: "Integrate Stripe Payment", project: "E-commerce Platform", status: "In Progress", due: "Today", priority: "High" },
    { id: "T-102", title: "Fix Login Bug", project: "Internal Tool", status: "Todo", due: "Tomorrow", priority: "Medium" },
    { id: "T-103", title: "Update Documentation", project: "E-commerce Platform", status: "Done", due: "Yesterday", priority: "Low" },
]

export function WorkerDashboard() {
    return (
        <div className="space-y-8 fade-in">
            <header className="border-b pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
                    <p className="text-muted-foreground mt-1">Focus on what matters today.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full border">
                        <Clock className="h-4 w-4 text-primary animate-pulse" />
                        <span className="font-mono font-medium">02:14:30</span>
                    </div>
                    <Button variant="destructive" size="sm">
                        <PauseCircle className="mr-2 h-4 w-4" /> Stop Timer
                    </Button>
                </div>
            </header>

            <div className="grid gap-6">
                {myTasks.map((task) => (
                    <Card key={task.id} className={task.status === "In Progress" ? "border-primary/50 bg-primary/5" : ""}>
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-start gap-4">
                                <div className={`mt-1 p-2 rounded-full ${task.status === "Done" ? "bg-emerald-100 text-emerald-600" :
                                        task.status === "In Progress" ? "bg-blue-100 text-blue-600" : "bg-secondary text-muted-foreground"
                                    }`}>
                                    <CheckCircle className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{task.title}</h3>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                        <span>{task.project}</span>
                                        <span>•</span>
                                        <span className={task.priority === "High" ? "text-red-500 font-medium" : ""}>
                                            {task.priority} Priority
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="text-right mr-4">
                                    <Badge variant={task.status === "In Progress" ? "default" : "outline"}>
                                        {task.status}
                                    </Badge>
                                    <div className="text-xs text-muted-foreground mt-1">Due {task.due}</div>
                                </div>

                                {task.status === "Todo" && (
                                    <Button size="sm">
                                        <PlayCircle className="mr-2 h-4 w-4" /> Start
                                    </Button>
                                )}
                                {task.status === "In Progress" && (
                                    <Button size="sm" variant="outline" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border-emerald-200">
                                        Mark Done
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
