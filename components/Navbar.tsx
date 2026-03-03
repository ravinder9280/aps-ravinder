'use client'
import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { toast } from 'sonner'

const Navbar = () => {
    return (
        <header className="bg-white border-b px-4 py-3 w-full">
            <div className="flex items-center gap-4 ">

            <SidebarTrigger  className='text-gray-950'/>
            <div className="flex items-center justify-between gap-2 w-full">
                <nav className="flex items-center gap-1.5 text-sm">
                    <span className="text-gray-700 font-medium">Scan</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-gray-500">Private Assets</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-[#0ea5a4] font-medium">New Scan</span>
                </nav>

                <div className="flex items-center gap-3">
                    <Button onClick={() => toast.success('Report exported')}
                        variant="outline"
                        className="  hover:bg-gray-50 text-gray-950"
                    >
                        Export Report
                    </Button>
                    <Button
                    onClick={() => toast.error('Scan stopped')}
                    variant="outline"
                        className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100 "
                    >
                        Stop Scan
                    </Button>
                </div>
            </div>
            </div>
        </header>
    )
}

export default Navbar