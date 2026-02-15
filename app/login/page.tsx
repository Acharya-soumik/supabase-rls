import { login, signup } from './actions'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-center mb-2">Welcome Back</h1>
        <p className="text-center text-gray-500 mb-8">Sign in to your secure inbox</p>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          
          <div className="flex gap-4 pt-2">
            <button
              formAction={login}
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium"
            >
              Log in
            </button>
            <button
              formAction={signup}
              className="flex-1 bg-white text-gray-700 border border-gray-300 py-2 rounded hover:bg-gray-50 transition font-medium"
            >
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
