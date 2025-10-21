import Link from 'next/link'
import React from 'react'

const DashboardPage = () => {
  return (
    <div className="bg-black text-white flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-red-500 text-2xl">Dashboard Page</h1>
      <Link href="/" className="mt-4 text-white underline">
        Go to Home
      </Link>
    </div>
  )
}

export default DashboardPage