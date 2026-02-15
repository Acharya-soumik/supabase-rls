import Link from 'next/link'

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-2">
          Authentication Error
        </h1>
        <p className="text-gray-500 mb-6">
          Something went wrong during authentication. Please check your
          credentials and try again.
        </p>
        <Link
          href="/login"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition font-medium"
        >
          Back to Login
        </Link>
      </div>
    </div>
  )
}
