"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
export default function Login() {
  const [email, setEmail] = useState(""), [msg, setMsg] = useState("");
  async function go() {
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin } });
    setMsg(error ? error.message : "Check your email for the sign-in link.");
  }
  return (<main><h1>Sign in</h1><div className="card"><input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" />
    <button className="btn" onClick={go}>Send link</button><p className="sub">{msg}</p></div></main>);
}
