-- Enable the pg_net extension if needed, but not strictly required for this demo
-- extensions are enabled by default on new projects usually

-- Create a table for messages
create table messages (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  sender_id uuid not null references auth.users(id) on delete cascade,
  receiver_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(content) > 0),
  is_read boolean default false not null
);

-- Set up Row Level Security (RLS)
-- See policies.sql for the specific policies
alter table messages enable row level security;

-- Performance indexes for message queries
create index idx_messages_sender_id on messages(sender_id);
create index idx_messages_receiver_id on messages(receiver_id);
create index idx_messages_receiver_unread on messages(receiver_id) where is_read = false;
create index idx_messages_created_at on messages(created_at desc);

