"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
export default function Library() {
  const [books, setBooks] = useState([]);
  useEffect(() => { supabase.from("books").select("id,title,genre,synopsis").order("created_at", { ascending: false }).then(({ data }) => setBooks(data || [])); }, []);
  return (<main><h1>Library</h1>{books.map(b => (
    <a key={b.id} href={`/book/${b.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="card"><h3>{b.title}</h3><span className="sub">{b.genre}</span><p>{b.synopsis}</p></div></a>))}
    {!books.length && <p className="sub">No books yet. Run supabase/seed.sql.</p>}</main>);
}
