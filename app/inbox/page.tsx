import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { MessageList } from './message-list'

export default async function InboxPage() {
  const supabase = await createClient()

  // 1. Verify Auth
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    redirect('/login')
  }

  // 2. Fetch Messages (RLS enforced automatically)
  // We fetch messages where the user is sender OR receiver
  const { data: messages, error: msgError } = await supabase
    .from('messages')
    .select('*')
    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
    .order('created_at', { ascending: false })

  if (msgError) {
    console.error('Error fetching messages:', msgError)
    return <div>Error loading messages. Please try again.</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <div className="font-bold text-xl text-blue-600">SecureMessenger</div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Logged in as: <span className="font-mono font-medium">{user.email}</span>
          </div>
          <form action="/auth/signout" method="post">
            <button className="text-sm text-red-600 hover:text-red-700 font-medium">
              Sign Out
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-10 px-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
          <p className="text-gray-500 mt-2">
            Secure, end-to-end RLS protected messaging.
          </p>
        </header>

        <MessageList initialMessages={messages || []} userId={user.id} />
      </main>
    </div>
  )
}
