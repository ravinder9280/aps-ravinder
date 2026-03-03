import React from 'react'
import DashboardSummary from '@/components/DashboardSummary'
import ScansTable from '@/components/ScansTable'

const Dashboard = () => {
    return (
        <div className="">
            <section className='py-6'>
                <DashboardSummary />
            </section>
            <section className='px-4'>
                <ScansTable />
            </section>
        </div>
    )
}

export default Dashboard