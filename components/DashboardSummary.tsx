'use client'

import React from 'react'
import { RefreshCw, Ban, AlertTriangle, Search, ArrowUp, ArrowDown } from 'lucide-react'

interface SummaryData {
    org: string
    owner: string
    totalScans: number
    scheduled: number
    rescans: number
    failedScans: number
    lastUpdated: string
}

interface SeverityData {
    label: string
    icon: React.ReactNode
    value: number
    trend: {
        direction: 'up' | 'down'
        percentage: string
        text: string
    }
    iconBgColor: string
}

const dashboardData = {
    summary: {
        org: "Project X",
        owner: "Nammagiri",
        totalScans: 100,
        scheduled: 1000,
        rescans: 100,
        failedScans: 100,
        lastUpdated: "10 mins ago"
    },
    severities: [
        {
            label: "Critical Severity",
            iconType: "ban",
            value: 86,
            trend: {
                direction: "up" as const,
                percentage: "+2%",
                text: "increase than yesterday"
            },
            iconColor: "text-pink-500",
            iconBgColor: "bg-pink-500/30"
        },
        {
            label: "High Severity",
            iconType: "alert",
            value: 16,
            trend: {
                direction: "up" as const,
                percentage: "+0.9%",
                text: "increase than yesterday"
            },
            iconColor: "text-orange-500",
            iconBgColor: "bg-orange-500/30"
        },
        {
            label: "Medium Severity",
            iconType: "alert",
            value: 26,
            trend: {
                direction: "down" as const,
                percentage: "+0.9%",
                text: "decrease than yesterday"
            },
            iconColor: "text-yellow-500",
            iconBgColor: "bg-yellow-500/30"
        },
        {
            label: "Low Severity",
            iconType: "search",
            value: 16,
            trend: {
                direction: "up" as const,
                percentage: "+0.9%",
                text: "increase than yesterday"
            },
            iconColor: "text-sky-400",
            iconBgColor: "bg-sky-400/30"
        }
    ]
}

const DashboardSummary = () => {
    const getIcon = (iconType: string, iconColor: string) => {
        switch (iconType) {
            case "ban":
                return <Ban className={`w-5 h-5 ${iconColor}`} />
            case "alert":
                return <AlertTriangle className={`w-5 h-5 ${iconColor}`} />
            case "search":
                return <Search className={`w-5 h-5 ${iconColor}`} />
            default:
                return null
        }
    }

    return (
        <div className="bg-background  p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 divide-x ">
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Org:</span>
                    <span className=" font-medium text-gray-900">{dashboardData.summary.org}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Owner:</span>
                    <span className=" font-medium text-gray-900">{dashboardData.summary.owner}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Total Scans:</span>
                    <span className=" font-medium text-gray-900">{dashboardData.summary.totalScans}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Scheduled:</span>
                    <span className=" font-medium text-gray-900">{dashboardData.summary.scheduled}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Rescans:</span>
                    <span className="text-sm font-medium text-gray-900">{dashboardData.summary.rescans}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">Failed Scans:</span>
                    <span className=" font-medium text-gray-900">{dashboardData.summary.failedScans}</span>
                    <div className="flex items-center gap-1.5 ml-1">
                        <RefreshCw className="w-3.5 h-3.5 text-green-500" />
                        <span className="text-sm text-gray-500 font-medium">{dashboardData.summary.lastUpdated}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {dashboardData.severities.map((severity, index) => (
                    <div key={index} className="rounded-lg p-5">
                        <div className="flex items-start justify-between mb-4">
                            <span className="text-lg font-medium text-gray-500">{severity.label}</span>
                            <div className={`${severity.iconBgColor} ${severity.iconColor} rounded-md w-9 h-9 flex items-center justify-center flex-shrink-0`}>
                                {getIcon(severity.iconType, severity.iconColor)}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-4xl font-bold text-gray-900">{severity.value}</span>
                        <div className={`flex items-center gap-1 text-sm ${severity.trend.direction === 'up' ? 'text-red-600' : 'text-green-600'}`}>
                            {severity.trend.direction === 'up' ? (
                                <ArrowUp className="w-3.5 h-3.5" />
                            ) : (
                                <ArrowDown className="w-3.5 h-3.5" />
                            )}
                            <span className='font-medium'>{severity.trend.percentage} {severity.trend.text}</span>
                        </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DashboardSummary
