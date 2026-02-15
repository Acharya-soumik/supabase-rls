'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function sendMessage(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('Unauthorized')
  }

  const receiverId = formData.get('receiverId') as string
  const content = formData.get('content') as string

  if (!receiverId || !content) {
    throw new Error('Missing required fields')
  }

  const { error } = await supabase.from('messages').insert({
    sender_id: user.id,
    receiver_id: receiverId,
    content,
  })

  if (error) {
    console.error('Error sending message:', error)
    throw new Error('Failed to send message')
  }

  revalidatePath('/inbox')
}

export async function markAsRead(messageId: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  // RLS ensures only receiver can update
  const { error } = await supabase
    .from('messages')
    .update({ is_read: true })
    .eq('id', messageId)

  if (error) {
    console.error('Error marking as read:', error)
    throw new Error('Failed to mark as read')
  }
  
  revalidatePath('/inbox')
}
