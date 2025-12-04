"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { DollarSign, Briefcase, Users, TrendingUp } from "lucide-react"

// Mock Data for CEO View
const stats = [
    { title: "Total Revenue", value: "$1.2M", change: "+12% YTD", icon: DollarSign },
    { title: "Active Projects", value: "12", change: "Across 3 Depts", icon: Briefcase },
    { title: "Client Satisfaction", value: "94%", change: "+2% vs Q3", icon: Users },
    { title: "Avg Margin", value: "22%", change: "Healthy", icon: TrendingUp },
]

const projects = [
    { id: "P-101", name: "Alpha Website Redesign", client: "Acme Corp", manager: "Alice M.", status: "Active", progress: 65, due: "Oct 30" },
    { id: "P-102", name: "iOS App Development", client: "Globex", manager: "Bob D.", status: "At Risk", progress: 25, due: "Nov 15" },
    { id: "P-103", name: "Internal Audit System", client: "Strucureo", manager: "Alice M.", status: "On Track", progress: 90, due: "Oct 25" },
    { id: "P-104", name: "Q4 Marketing Blast", client: "Soylent", manager: "Unassigned", status: "Pending Approval", progress: 0, due: "Dec 01" },
]

export function CEODashboard() {
    const [projectList, setProjectList] = React.useState(projects)

    const handleApprove = (projectId: string) => {
        setProjectList(prev => prev.map(p =>
            p.id === projectId
                ? { ...p, status: "Active", manager: "Assigned (Pending)" }
                : p
        ))
    }

    return (
        <div className="space-y-8 fade-in">
            <header className="border-b pb-6">
                <h1 className="text-3xl font-bold tracking-tight">Executive Overview</h1>
                <p className="text-muted-foreground mt-1">Global operational status and performance metrics.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.change}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Projects List */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">Recent Projects</h2>
                    <Button variant="outline" size="sm">View All</Button>
                </div>

                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Project</TableHead>
                                    <TableHead>Client</TableHead>
                                    <TableHead>Manager</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Progress</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {projectList.map((project) => (
                                    <TableRow key={project.id}>
                                        <TableCell className="font-medium">{project.name}</TableCell>
                                        <TableCell>{project.client}</TableCell>
                                        <TableCell>{project.manager}</TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                project.status === "Active" ? "default" :
                                                    project.status === "At Risk" ? "destructive" :
                                                        project.status === "Pending Approval" ? "secondary" : "outline"
                                            }>
                                                {project.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="w-full bg-secondary rounded-full h-2.5">
                                                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                            </div>
                                            <span className="text-xs text-muted-foreground mt-1">{project.progress}%</span>
                                        </TableCell>
                                        <TableCell>{project.due}</TableCell>
                                        <TableCell className="text-right">
                                            {project.status === "Pending Approval" && (
                                                <Button
                                                    size="sm"
                                                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                                                    onClick={() => handleApprove(project.id)}
                                                >
                                                    Approve
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
