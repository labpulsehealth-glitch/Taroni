"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
export default function Wishes() {
  const [list, setList] = useState([]), [t, setT] = useState(""), [err, setErr] = useState("");
  const load = () => supabase.from("wishes").select("*").order("votes", { ascending: false }).then(({ data }) => setList(data || []));
  useEffect(() => { load(); }, []);
  async function add() { const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("wishes").insert({ text: t, user_id: u.user?.id }); setErr(error?.message || ""); setT(""); load(); }
  async function vote(id) { const { error } = await supabase.rpc("vote_wish", { p_wish: id }); setErr(error?.message || ""); load(); }
  return (<main><h1>Reader Wishes</h1><p className="sub">Can’t find it? Wish for it. Authors see what readers want.</p>
    <div className="card"><input value={t} onChange={e => setT(e.target.value)} placeholder="I wish there was a story about…" /><button className="btn" onClick={add}>Post wish</button><p className="sub">{err}</p></div>
    {list.map(w => <div className="card row" key={w.id}><span>{w.text}</span><button className="btn" onClick={() => vote(w.id)}>▲ {w.votes}</button></div>)}</main>);
}
