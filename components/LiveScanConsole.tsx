'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronLeft, Clock, X } from 'lucide-react'


const liveScanData = {
    status: {
        title: "Live Scan Console",
        isRunning: true,
        statusText: "Running..."
    },
    activityLog: [
        {
            timestamp: "09:00:00",
            message: "Starting reconnaissance phase...",
            highlights: []
        },
        {
            timestamp: "09:02:15",
            message: "Port scanning completed. Identified web server: helpdesk.denocorp.com: Apache httpd 2.4.65 on port 88",
            highlights: ["helpdesk.denocorp.com"]
        },
        {
            timestamp: "09:05:30",
            message: "Found login page at /login",
            highlights: []
        },
        {
            timestamp: "09:07:45",
            message: "Discovered comment in source: TODO: Delete the testing account (test:test)",
            highlights: ["test:test"]
        },
        {
            timestamp: "09:10:20",
            message: "Testing credentials...",
            highlights: []
        },
        {
            timestamp: "09:12:00",
            message: "Login successful. Redirected to /password/test",
            highlights: ["/password/test"]
        },
        {
            timestamp: "09:15:30",
            message: "POST method not working as expected. Trying alternative approach...",
            highlights: []
        },
        {
            timestamp: "09:18:45",
            message: "Accessing dashboard using X-UserId: 18032 header",
            highlights: ["X-UserId: 18032"]
        },
        {
            timestamp: "09:20:00",
            message: "IDOR vulnerability confirmed. User can access other users' data by modifying X-UserId header.",
            highlights: ["IDOR vulnerability"]
        }
    ],
    findings: [
        {
            severity: "Critical" as const,
            title: "SQL Injection in Authentication Endpoint",
            endpoint: "/api/users/profile",
            timestamp: "18:45:23",
            description: "Time-based blind SQL injection confirmed on user-controlled input during authentication flow. Exploitation allows database-level access."
        },
        {
            severity: "High" as const,
            title: "Unauthorized Access to User Metadata",
            endpoint: "/api/auth/login",
            timestamp: "18:45:23",
            description: "Authenticated low-privilege user was able to access metadata of other users. Access control checks were missing."
        },
        {
            severity: "Medium" as const,
            title: "Broken Authentication Rate Limiting",
            endpoint: "/api/search",
            timestamp: "18:45:23",
            description: "No effective rate limiting detected on login attempts. Automated brute-force attempts possible."
        }
    ]
}

const LiveScanConsole = () => {
    const [activeTab, setActiveTab] = useState<'activity' | 'verification'>('activity')

    const getSeverityBadge = (severity: string) => {
        switch (severity) {
            case 'Critical':
                return 'bg-red-600 text-white'
            case 'High':
                return 'bg-orange-600 text-white'
            case 'Medium':
                return 'bg-yellow-600 text-white'
            case 'Low':
                return 'bg-green-600 text-white'
            default:
                return 'bg-gray-600 text-white'
        }
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200 mt-6 w-full">
            <div className='flex items-center justify-between w-full bg-gray-100 border-b p-4 border-gray-200'>
                <div className="flex items-center gap-8    ">

                    <div className="flex items-center gap-2 ">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                        <h3 className="text-lg font-semibold text-gray-900">{liveScanData.status.title}</h3>
                    </div >
                    <div className='flex items-center gap-2 p-2 bg-gray-200 rounded-md'>
                        <Clock className='w-4 h-4 text-gray-500' />


                        <span className="text-sm text-gray-500">{liveScanData.status.statusText}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                        <ChevronDown className="w-6 h-6 text-gray-500" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                </div>
            </div>

            <div className="flex h-[500px] ">
                <div className="flex-1 border-r border-gray-200 flex flex-col p-2">
                    <div className="px-4 ">

                        <div className="flex gap-6">
                            <button
                                onClick={() => setActiveTab('activity')}
                                className={`py-4 px-6  font-medium transition-colors ${activeTab === 'activity'
                                    ? 'text-[#0ea5a4] border-b-2 border-[#0ea5a4]'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Activity Log
                            </button>
                            <button
                                onClick={() => setActiveTab('verification')}
                                className={`py-4 px-6  font-medium transition-colors ${activeTab === 'verification'
                                    ? 'text-[#0ea5a4] border-b-2 border-[#0ea5a4]'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Verification Loops
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 bg-white">
                        <div className="space-y-1.5 font-mono text-sm text-gray-800">
                            {liveScanData.activityLog.map((entry, index) => {
                                const parts = []
                                let lastIndex = 0
                                let message = entry.message

                                entry.highlights?.forEach(highlight => {
                                    const index = message.indexOf(highlight, lastIndex)
                                    if (index !== -1) {
                                        if (index > lastIndex) {
                                            parts.push({ text: message.slice(lastIndex, index), highlight: false })
                                        }
                                        parts.push({ text: highlight, highlight: true })
                                        lastIndex = index + highlight.length
                                    }
                                })

                                if (lastIndex < message.length) {
                                    parts.push({ text: message.slice(lastIndex), highlight: false })
                                }

                                if (parts.length === 0) {
                                    parts.push({ text: message, highlight: false })
                                }

                                return (
                                    <div key={index} className="leading-relaxed">
                                        <span className="text-gray-500">[{entry.timestamp}]</span>{' '}
                                        {parts.map((part, partIndex) => (
                                            <span
                                                key={partIndex}
                                                className={part.highlight ? 'text-primary font-semibold' : ''}
                                            >
                                                {part.text}
                                            </span>
                                        ))}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className="w-1/2 flex flex-col">
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Finding Log</h3>

                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {liveScanData.findings.map((finding, index) => (
                            <div
                                key={index}
                                className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityBadge(
                                            finding.severity
                                        )}`}
                                    >
                                        {finding.severity}
                                    </span>
                                    <span className=" text-gray-400">{finding.timestamp}</span>
                                </div>
                                <h4 className=" font-semibold text-gray-950  mb-2">{finding.title}</h4>
                                <p className=" text-primary font-medium mb-3">{finding.endpoint}</p>
                                <p className=" text-gray-600 leading-relaxed">{finding.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LiveScanConsole
