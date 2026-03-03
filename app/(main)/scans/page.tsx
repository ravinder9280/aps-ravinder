import React from 'react'
import ScanStatus from '@/components/ScanStatus'
import LiveScanConsole from '@/components/LiveScanConsole'

const Scans = () => {
    return (
        <div className='p-6'>
            <ScanStatus />
            <LiveScanConsole />
        </div>
    )
}

export default Scans