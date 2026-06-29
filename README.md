# Tile & Board — foundation

This is step one: account sign-up/sign-in and a home screen listing the games.
No game is playable yet — the word-tile game is next, then chess, checkers,
and solitaire.

You don't need to write any code to get this running. There are two
one-time accounts to create, both free.

## 1. Create a Supabase project (your database + login system)

1. Go to supabase.com and create a free account, then create a new project.
2. In the project, open **Project Settings → API**. You'll see a
   **Project URL** and an **anon public key** — copy both somewhere safe.
3. Open the **SQL Editor** in Supabase and run this once, to create the
   table that stores usernames:

   ```sql
   create table profiles (
     id uuid references auth.users primary key,
     username text unique not null
   );
   ```

That's the entire backend for now — Supabase is handling auth and storage,
so there's no separate server to run.

## 2. Connect the app to your Supabase project

In this folder, make a copy of `.env.example` named `.env`, and paste in
the Project URL and anon key you copied above.

## 3. Previewing it

I can't run this for you directly, but here's how you (or anyone with
Node.js installed) would preview it on a computer:

```
npm install
npm run dev
```

That opens it at a local address in your browser. On a phone, "Add to Home
Screen" from the browser menu installs it as an app icon (this is what
makes push notifications work on iOS).

## 4. Putting it live on the internet

When we're ready for this to be reachable by real players anywhere, the
path is: create a free Vercel account, connect it to this project's code,
paste your two Supabase keys into Vercel's environment variable settings,
and deploy. I'll walk you through each click when we get there — no coding
needed.

## What's next

- The word-tile game board and rules
- Matchmaking (inviting a friend by username)
- Wiring up real push notifications for "it's your turn"
- Chess, checkers, and solitaire, reusing the same plumbing
