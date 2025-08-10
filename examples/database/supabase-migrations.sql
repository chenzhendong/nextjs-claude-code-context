-- Example Supabase Migration File
-- This demonstrates common patterns for setting up a flexible database schema

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Create profiles table (extends auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text not null,
  full_name text,
  avatar_url text,
  role text default 'user'::text check (role in ('user', 'admin'))
);

-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Create policies for profiles
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);

-- Create function to handle user creation
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

-- Create trigger for new user creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Create function to update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- Create trigger for updated_at
create trigger handle_updated_at
  before update on profiles
  for each row execute procedure public.handle_updated_at();

-- Example: Create a flexible settings table
create table public.user_settings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  key text not null,
  value jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, key)
);

alter table public.user_settings enable row level security;

create policy "Users can manage their own settings"
  on user_settings for all
  using (auth.uid() = user_id);

create trigger handle_user_settings_updated_at
  before update on user_settings
  for each row execute procedure public.handle_updated_at();

-- Example: Create a flexible content table (posts, articles, etc.)
create table public.content (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  content text,
  metadata jsonb default '{}'::jsonb,
  status text default 'draft'::text check (status in ('draft', 'published', 'archived')),
  type text default 'post'::text,
  slug text unique
);

alter table public.content enable row level security;

create policy "Published content is viewable by everyone"
  on content for select
  using (status = 'published');

create policy "Authors can manage their own content"
  on content for all
  using (auth.uid() = author_id);

create trigger handle_content_updated_at
  before update on content
  for each row execute procedure public.handle_updated_at();

-- Create indexes for performance
create index profiles_email_idx on profiles(email);
create index user_settings_user_id_idx on user_settings(user_id);
create index user_settings_key_idx on user_settings(key);
create index content_author_id_idx on content(author_id);
create index content_status_idx on content(status);
create index content_type_idx on content(type);
create index content_slug_idx on content(slug);