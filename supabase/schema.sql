-- Taroni database. Run once in Supabase: SQL Editor > New query > paste > Run.
create table profiles (id uuid primary key references auth.users on delete cascade, display_name text, coins int not null default 0,
  streak_days int not null default 0, last_read_on date, created_at timestamptz default now());
create table books (id uuid primary key default gen_random_uuid(), author_id uuid references profiles(id), title text not null, genre text,
  synopsis text, cover_url text, created_at timestamptz default now());
create table chapters (id uuid primary key default gen_random_uuid(), book_id uuid references books(id) on delete cascade, number int not null,
  title text not null, content text not null, price_coins int not null default 0, music_url text, unique (book_id, number));
create table unlocks (user_id uuid references profiles(id), chapter_id uuid references chapters(id), primary key (user_id, chapter_id));
create table coin_ledger (id bigserial primary key, user_id uuid references profiles(id), delta int not null, reason text, ref text unique, created_at timestamptz default now());
create table author_earnings (id bigserial primary key, author_id uuid references profiles(id), chapter_id uuid references chapters(id), coins int not null, created_at timestamptz default now());
create table wishes (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id), text text not null, genre text, votes int not null default 0, created_at timestamptz default now());
create table wish_votes (user_id uuid references profiles(id), wish_id uuid references wishes(id), primary key (user_id, wish_id));

create view chapter_index as select id, book_id, number, title, price_coins from chapters;   -- titles and prices visible to all; content is protected

alter table profiles enable row level security; alter table books enable row level security; alter table chapters enable row level security;
alter table unlocks enable row level security; alter table coin_ledger enable row level security; alter table author_earnings enable row level security;
alter table wishes enable row level security; alter table wish_votes enable row level security;

create policy "own profile" on profiles for select using (id = auth.uid());
create policy "books public" on books for select using (true);
create policy "authors add books" on books for insert with check (author_id = auth.uid());
create policy "authors edit books" on books for update using (author_id = auth.uid());
create policy "read free, unlocked or own chapters" on chapters for select using (
  price_coins = 0 or exists (select 1 from unlocks u where u.user_id = auth.uid() and u.chapter_id = chapters.id)
  or exists (select 1 from books b where b.id = chapters.book_id and b.author_id = auth.uid()));
create policy "authors add chapters" on chapters for insert with check (exists (select 1 from books b where b.id = book_id and b.author_id = auth.uid()));
create policy "own unlocks" on unlocks for select using (user_id = auth.uid());
create policy "own ledger" on coin_ledger for select using (user_id = auth.uid());
create policy "authors see earnings" on author_earnings for select using (author_id = auth.uid());
create policy "wishes public" on wishes for select using (true);
create policy "post wishes" on wishes for insert with check (user_id = auth.uid());

create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into profiles (id, display_name) values (new.id, split_part(new.email, '@', 1)); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function handle_new_user();

-- Unlock a paid chapter with coins. Author earns 70% of net (coin value less about 3% gateway cost).
create function unlock_chapter(p_chapter uuid) returns text language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); price int; auth_id uuid; bal int;
begin
  if uid is null then raise exception 'Please sign in'; end if;
  select c.price_coins, b.author_id into price, auth_id from chapters c join books b on b.id = c.book_id where c.id = p_chapter;
  if price = 0 or exists (select 1 from unlocks where user_id = uid and chapter_id = p_chapter) then return 'already'; end if;
  select coins into bal from profiles where id = uid for update;
  if bal < price then raise exception 'Not enough coins'; end if;
  update profiles set coins = coins - price where id = uid;
  insert into unlocks values (uid, p_chapter);
  insert into coin_ledger (user_id, delta, reason) values (uid, -price, 'unlock');
  insert into author_earnings (author_id, chapter_id, coins) values (auth_id, p_chapter, floor(price * 0.97 * 0.7));
  return 'ok';
end $$;

-- Called only by the Paystack webhook (service role). The unique ref prevents double credit.
create function credit_coins(p_user uuid, p_coins int, p_ref text) returns void language plpgsql security definer set search_path = public as $$
begin
  insert into coin_ledger (user_id, delta, reason, ref) values (p_user, p_coins, 'purchase', p_ref) on conflict (ref) do nothing;
  if found then update profiles set coins = coins + p_coins where id = p_user; end if;
end $$;
revoke all on function credit_coins from public, anon, authenticated;

create function vote_wish(p_wish uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Please sign in'; end if;
  insert into wish_votes values (auth.uid(), p_wish) on conflict do nothing;
  if found then update wishes set votes = votes + 1 where id = p_wish; end if;
end $$;
grant execute on function unlock_chapter, vote_wish to authenticated;
