'use client'

import React from 'react'
import { Search, Filter, Columns, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

interface VulnerabilityCount {
    critical: number
    high: number
    medium: number
    low: number
}

interface ScanData {
    scanName: string
    type: string
    status: 'Completed' | 'Scheduled' | 'Failed'
    progress: number
    vulnerability: VulnerabilityCount
    lastScan: string
}

const scansData: ScanData[] = [
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Completed",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 23, low: 18 },
        lastScan: "4d ago"
    },
    {
        scanName: "IoT Devices",
        type: "Blackbox",
        status: "Scheduled",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 0, low: 0 },
        lastScan: "4d ago"
    },
    {
        scanName: "IoT Devices",
        type: "Blackbox",
        status: "Scheduled",
        progress: 100,
        vulnerability: { critical: 5, high: 12, medium: 0, low: 0 },
        lastScan: "4d ago"
    },
    {
        scanName: "Temp Data",
        type: "Greybox",
        status: "Failed",
        progress: 10,
        vulnerability: { critical: 2, high: 4, medium: 8, low: 1 },
        lastScan: "3d ago"
    },
    {
        scanName: "Web App Servers",
        type: "Greybox",
        status: "Failed",
        progress: 10,
        vulnerability: { critical: 2, high: 4, medium: 8, low: 1 },
        lastScan: "3d ago"
    }
]

const ScansTable = () => {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Completed':
                return (
                    <span className="px-2.5 py-1 rounded-md bg-green-50 text-green-700 border border-green-200 text-sm font-medium">
                        {status}
                    </span>
                )
            case 'Scheduled':
                return (
                    <span className="px-2.5 py-1 rounded-md bg-gray-50 text-gray-700 border border-gray-200 text-sm font-medium">
                        {status}
                    </span>
                )
            case 'Failed':
                return (
                    <span className="px-2.5 py-1 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                        {status}
                    </span>
                )
            default:
                return null
        }
    }

    const getProgressBar = (progress: number) => {
        const isFailed = progress < 100
        return (
            <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className={`h-full ${isFailed ? 'bg-red-500' : 'bg-[#0ea5a4]'}`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="text-sm text-gray-700 font-medium">{progress}%</span>
            </div>
        )
    }

    const getVulnerabilityBadges = (vuln: VulnerabilityCount) => {
        const badges = []
        if (vuln.critical > 0) {
            badges.push(
                <span key="critical" className="px-2 py-0.5 rounded bg-red-600 text-white text-xs font-medium">
                    {vuln.critical}
                </span>
            )
        }
        if (vuln.high > 0) {
            badges.push(
                <span key="high" className="px-2 py-0.5 rounded bg-orange-600  text-white text-xs font-medium">
                    {vuln.high}
                </span>
            )
        }
        if (vuln.medium > 0) {
            badges.push(
                <span key="medium" className="px-2 py-0.5 rounded bg-yellow-600  text-white text-xs font-medium">
                    {vuln.medium}
                </span>
            )
        }
        if (vuln.low > 0) {
            badges.push(
                <span key="low" className="px-2 py-0.5 rounded bg-green-600 text-white text-xs font-medium">
                    {vuln.low}
                </span>
            )
        }
        return <div className="flex items-center gap-1.5 flex-wrap">{badges}</div>
    }

    return (
        <div className="bg-background rounded-lg overflow-hidden">
            <div className="flex items-center justify-between flex-col md:flex-row mb-6 p-6 gap-4">
                <div className="flex-1 ">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search scans by name or type..."
                            className="pl-10 h-10 w-full bg-white border-gray-300"
                        />
                    </div>
                </div>

                <div className="flex items-center flex-col md:flex-row gap-3">
                    <Button
                        variant="outline"
                        className="bg-white text-gray-500  h-10"
                    >
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </Button>
                    <Button
                        variant="outline"
                        className="bg-white text-gray-500  h-10"
                    >
                        <Columns className="w-4 h-4 mr-2" />
                        Column
                    </Button>
                    <Button
                    onClick={() => toast.success('New scan created')}
                        className="bg-[#0ea5a4] hover:bg-[#0d9493] text-white h-10"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        New scan
                    </Button>
                </div>
            </div>

            <div className="overflow-x-auto max-w-full">
                <table className="w-full">
                    <thead className='border-b border-gray-200 p-6'>
                        <tr className="">
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Scan Name</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Type</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Progress</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Vulnerability</th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Last Scan</th>
                        </tr>
                    </thead>
                    <tbody className='divide-y p-6'>
                        {scansData.map((scan, index) => (
                            <tr key={index} className=" hover:bg-gray-50">
                                <td className="py-4 px-4 text-gray-950 font-medium">{scan.scanName}</td>
                                <td className="py-4 px-4 text-gray-950 text-sm font-medium">{scan.type}</td>
                                <td className="py-4 px-4">
                                    {getStatusBadge(scan.status)}
                                </td>
                                <td className="py-4 px-4">
                                    {getProgressBar(scan.progress)}
                                </td>
                                <td className="py-4 px-4">
                                    {getVulnerabilityBadges(scan.vulnerability)}
                                </td>
                                <td className="py-4 px-4 text-sm text-gray-500 font-medium">{scan.lastScan}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ScansTable
