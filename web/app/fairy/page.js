"use client";
import { useState } from "react";
import { useSession } from "../../lib/useSession";
export default function Fairy() {
  const session = useSession();
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Dearest gentle reader, what tale shall quicken your heart this season?" }]);
  const [q, setQ] = useState("");
  async function send() {
    if (!q.trim()) return;
    const next = [...msgs, { role: "user", content: q }]; setMsgs(next); setQ("");
    const r = await fetch("/api/fairy", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${session?.access_token}` },
      body: JSON.stringify({ messages: next.slice(1) }) });
    const j = await r.json();
    setMsgs([...next, { role: "assistant", content: j.reply || j.error }]);
  }
  return (<main><h1>Your Fairy Godmother</h1>{!session && <p className="sub">Please <a href="/login">sign in</a> to chat.</p>}
    <div className="card">{msgs.map((m, i) => <div key={i} className={`msg ${m.role === "user" ? "me" : "fg"}`}>{m.content}</div>)}
      <input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Tell her what you love…" />
      <button className="btn" onClick={send}>Ask</button></div></main>);
}
