"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useSession } from "../../lib/useSession";
import { PACKS } from "../../lib/config";
export default function Coins() {
  const session = useSession(), [coins, setCoins] = useState(null);
  useEffect(() => { if (session) supabase.from("profiles").select("coins").eq("id", session.user.id).single().then(({ data }) => setCoins(data?.coins)); }, [session]);
  async function buy(c) {
    const r = await fetch("/api/paystack/init", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ coins: c }) });
    const j = await r.json(); if (j.url) location.href = j.url;
  }
  if (!session) return <main><p>Please <a href="/login">sign in</a>.</p></main>;
  return (<main><h1>Coins: {coins ?? "…"}</h1>{PACKS.map(p => <div className="card row" key={p.coins}><span>{p.coins} coins</span>
    <button className="btn" onClick={() => buy(p.coins)}>₦{p.naira.toLocaleString()}</button></div>)}</main>);
}
