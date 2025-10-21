import Link from 'next/link';
import React from 'react'

export default function Home() {
  return (
    <div className="bg-black flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl text-blue-500">Welcome to the Home Page</h1>
      <Link href="/dashboard" className="mt-4 text-white underline">
        Go to Dashboard
      </Link>
      <Link href="/comment-form" className="mt-4 text-white underline">
        Go to Comment Form
      </Link>
      <Link href="/user_data" className="mt-4 text-white underline">
        Go to User Data Form
      </Link>
      <Link href="/user_data_info" className="mt-4 text-white underline">
        View Submitted User Data
      </Link>
    </div>
  );
}
