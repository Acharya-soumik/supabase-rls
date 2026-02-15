-- RLS Policies for the messages table

-- Policy 1: Users can view their own messages (either as sender or receiver)
create policy "Users can view own messages"
on messages
for select
using (
  auth.uid() = sender_id 
  OR auth.uid() = receiver_id
);

-- Policy 2: Users can send messages (sender_id must match their auth uid)
create policy "Users can send messages"
on messages
for insert
with check (
  auth.uid() = sender_id
);

-- Policy 3: Only the receiver can update a message (e.g., to mark it as read)
-- This strictly prevents the sender from modifying sent messages
create policy "Receiver can mark read"
on messages
for update
using (
  auth.uid() = receiver_id
)
with check (
  auth.uid() = receiver_id
);

-- Policy 4: Users cannot delete messages (standard for audit/messaging history)
-- (No delete policy = strict deny by default)
