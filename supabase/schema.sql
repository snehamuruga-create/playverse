-- PLAYVERSE Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor to enable production persistence.

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  avatar_url text,
  bio text default 'Exploring the Playverse.',
  xp integer default 0 not null,
  level integer default 1 not null,
  streak_days integer default 1 not null,
  games_played integer default 0 not null,
  quizzes_completed integer default 0 not null,
  preferences jsonb default '{"notifications": true, "soundEffects": true, "accent": "cyan", "publicProfile": true}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.user_achievements (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  achievement_id text not null,
  unlocked_at timestamptz default now(),
  unique(user_id, achievement_id)
);

create table if not exists public.favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  game_id text not null,
  created_at timestamptz default now(),
  unique(user_id, game_id)
);

create table if not exists public.community_posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  author_name text not null,
  author_level integer default 1,
  title text not null,
  body text not null,
  tag text default 'Discussion',
  likes_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists public.community_comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.community_posts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  author_name text not null,
  body text not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.user_achievements enable row level security;
alter table public.favorites enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;

create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Users can view own achievements" on public.user_achievements for select using (auth.uid() = user_id);
create policy "Users can insert own achievements" on public.user_achievements for insert with check (auth.uid() = user_id);

create policy "Users can view own favorites" on public.favorites for select using (auth.uid() = user_id);
create policy "Users can manage own favorites" on public.favorites for all using (auth.uid() = user_id);

create policy "Anyone can view posts" on public.community_posts for select using (true);
create policy "Authenticated users can create posts" on public.community_posts for insert with check (auth.uid() = user_id);

create policy "Anyone can view comments" on public.community_comments for select using (true);
create policy "Authenticated users can create comments" on public.community_comments for insert with check (auth.uid() = user_id);
