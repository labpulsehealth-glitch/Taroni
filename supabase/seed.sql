-- Sample content so the library is not empty. Run after schema.sql.
with b as (insert into books (title, genre, synopsis) values
 ('Harmattan Hearts', 'Romance', 'A slow-burn love story set in Benin City.') returning id)
insert into chapters (book_id, number, title, content, price_coins)
select id, 1, 'The Gate', 'The harmattan wind carried the scent of woodsmoke across the compound, and Ada paused at the gate, certain that tonight something would change.', 0 from b
union all select id, 2, 'The Violin', 'Inside, the lamps were already lit. Somewhere beyond the wall, a violin began to play, soft as a secret.', 20 from b;
