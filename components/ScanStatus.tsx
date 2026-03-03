
import React from 'react'
import { Search, Network, FlaskConical, CheckSquare, FileText } from 'lucide-react'


const scanStatusData = {
    progress: 0,
    status: "In Progress",
    workflow: [
        {
            name: "Spidering",
            iconType: "search",
            isActive: true
        },
        {
            name: "Mapping",
            iconType: "network",
            isActive: false
        },
        {
            name: "Testing",
            iconType: "flask",
            isActive: false
        },
        {
            name: "Validating",
            iconType: "check",
            isActive: false
        },
        {
            name: "Reporting",
            iconType: "file",
            isActive: false
        }
    ],
    details: {
        scanType: "Grey Box",
        targets: "google.com",
        startedAt: "Nov 22, 09:00AM",
        credentials: "2 Active",
        files: "Control.pdf",
        checklists: "40/350"
    }
}

const ScanStatus = () => {
    const getIcon = (iconType: string, isActive: boolean) => {
        const iconClass = isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-gray-400"

        switch (iconType) {
            case "search":
                return <Search className={iconClass} />
            case "network":
                return <Network className={iconClass} />
            case "flask":
                return <FlaskConical className={iconClass} />
            case "check":
                return <CheckSquare className={iconClass} />
            case "file":
                return <FileText className={iconClass} />
            default:
                return null
        }
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex gap-12">
                <div className="flex  items-center">
                    <div className="relative  w-36 h-36">
                        <svg className="w-36 h-36 transform -rotate-90">
                            <circle
                                cx="72"
                                cy="72"
                                r="64"
                                stroke="#1f2937"
                                strokeWidth="10"
                                fill="#1f2937"
                            />
                            <circle
                                cx="72"
                                cy="72"
                                r="64"
                                stroke="#0ea5a4"
                                strokeWidth="4"
                                fill="none"
                                strokeDasharray={`${2 * Math.PI * 64}`}
                                strokeDashoffset={`${2 * Math.PI * 64 * (1 - scanStatusData.progress / 100)}`}
                                className="transition-all duration-300"
                                style={{ filter: 'drop-shadow(0 0 8px rgba(14, 165, 164, 0.5))' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-[#0ea5a4]">{scanStatusData.progress}%</span>
                            <span className="text-sm text-[#0ea5a4]/80 font-medium mt-1">{scanStatusData.status}</span>
                        </div>
                    </div>
                    <div className="w-px h-40 bg-gray-300 ml-6"></div>
                </div>

                <div className="flex-1 flex flex-col gap-10">
                    <div>
                        <div className="flex items-center">
                            {scanStatusData.workflow.map((step, index) => (
                                <React.Fragment key={index}>
                                    <div className="flex flex-col items-center">
                                        <div
                                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${step.isActive
                                                    ? "bg-[#0ea5a4] shadow-lg shadow-[#0ea5a4]/40"
                                                    : "border-2 border-gray-300 bg-white"
                                                }`}
                                        >
                                            {getIcon(step.iconType, step.isActive)}
                                        </div>
                                        <span
                                            className={`mt-2 text-sm font-medium ${step.isActive ? "text-gray-900" : "text-gray-500"
                                                }`}
                                        >
                                            {step.name}
                                        </span>
                                    </div>
                                    {index < scanStatusData.workflow.length - 1 && (
                                        <div className="h-0.5 w-12 bg-gray-300 mx-2"></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-6 gap-x-8 pt-6 border-t gap-y-4">
                        <div>
                            <span className="text-sm text-gray-500">Scan Type:</span>
                            <p className="text-sm font-bold text-gray-900 mt-1">{scanStatusData.details.scanType}</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Targets:</span>
                            <p className="text-sm font-bold text-gray-900 mt-1">{scanStatusData.details.targets}</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Started At:</span>
                            <p className="text-sm font-bold text-gray-900 mt-1">{scanStatusData.details.startedAt}</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Credentials:</span>
                            <p className="text-sm font-bold text-gray-900 mt-1">{scanStatusData.details.credentials}</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Files:</span>
                            <p className="text-sm font-bold text-gray-900 mt-1">{scanStatusData.details.files}</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Checklists:</span>
                            <p className="text-sm font-bold text-[#0ea5a4] mt-1">{scanStatusData.details.checklists}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ScanStatus
