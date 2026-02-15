# Secure Messaging RLS Demo

This project demonstrates a production-grade secure messaging system using **Next.js 15 App Router** and **Supabase Row Level Security (RLS)**.

It focuses on strict data isolation, ensuring users can only access messages they are explicitly part of (sender or receiver).

## 🔐 Security Model

The security is enforced at the database level using Supabase RLS policies.
**Messages are never accessible unless `auth.uid()` matches `sender_id` or `receiver_id`.**

Even if a malicious user tries to bypass the UI and call the API directly, the database will return 0 rows.

### Key Policies (`sql/policies.sql`)

1.  **Read Access**:
    ```sql
    create policy "Users can view own messages"
    on messages for select
    using (auth.uid() = sender_id OR auth.uid() = receiver_id);
    ```

2.  **Write Access (Sending)**:
    ```sql
    create policy "Users can send messages"
    on messages for insert
    with check (auth.uid() = sender_id);
    ```
    *Ensures a user cannot spoof the `sender_id`.*

3.  **Update Access (Mark as Read)**:
    ```sql
    create policy "Receiver can mark read"
    on messages for update
    using (auth.uid() = receiver_id);
    ```
    *Strictly limits updates: Only the receiver can modify the message metadata (e.g., `is_read`). Senders cannot edit sent messages.*

## 🛠 Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Database**: Supabase (PostgreSQL)
-   **Auth**: Supabase Auth (SSR with Cookies)
-   **Styling**: Tailwind CSS
-   **Type Safety**: TypeScript

## 📂 Project Structure

-   `sql/` - Database schema and RLS policies (The "Brain" of the security).
-   `lib/supabase/` - Server and Client Supabase utilities.
-   `proxy.ts` - Next.js 16 Proxy (session refresh + auth cookie handling).
-   `app/inbox/` - Secure inbox UI and Server Actions.
-   `app/login/` - Auth pages (login/signup).
-   `types/` - TypeScript definitions for the database schema.

## 🔄 Session Management

This project uses a `proxy.ts` file (Next.js 16's successor to `middleware.ts`) for session refresh. This ensures Supabase auth tokens are refreshed on every request before Server Components render.

**Why `proxy.ts` instead of `middleware.ts`?**  
Next.js 16 deprecated `middleware.ts` (partly due to CVE-2025-29927) and renamed it to `proxy.ts` to clarify its purpose as a network boundary layer. Auth enforcement still happens in Server Components and Server Actions using `supabase.auth.getUser()`.


## 🚀 Getting Started

1.  Clone the repo.
2.  Copy `.env.local.example` to `.env.local` and add your Supabase credentials.
3.  Run the SQL from `sql/schema.sql` and `sql/policies.sql` in your Supabase SQL Editor.
4.  `npm install`
5.  `npm run dev`
