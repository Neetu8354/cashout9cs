"use client";

import { useEffect, useState } from "react";
import InstallApp from "@/components/InstallApp";
import { api, deviceId } from "@/lib/client";

const CSS = `
        html, body { color-scheme: dark only; background: #050505 !important; color: #eee !important; }
        .v-page {
          min-height: 100vh; min-height: 100dvh; box-sizing: border-box; padding: 24px 16px calc(24px + env(safe-area-inset-bottom));
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; color-scheme: dark;
          background:
            radial-gradient(ellipse 60% 45% at 50% 0%, rgba(201,146,40,0.32), transparent 70%),
            repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 14px),
            #050505;
          font-family: var(--font-geist-sans, system-ui), -apple-system, 'Segoe UI', sans-serif;
        }
        .v-card {
          width: 100%; max-width: 384px; box-sizing: border-box; background: #000; color: #eee; text-align: center;
          border: 1px solid rgba(212,175,55,0.45); border-radius: 26px; padding: 26px 28px 22px;
          box-shadow: 0 0 60px rgba(201,146,40,0.16), 0 24px 60px rgba(0,0,0,0.6);
        }
        .v-logo { display: block; width: 100%; max-width: 220px; height: auto; object-fit: contain; margin: 0 auto; }
        .v-rule { height: 1px; margin: 14px 0 20px; background: linear-gradient(90deg, transparent, rgba(212,175,55,0.55), transparent); }
        .v-title {
          margin: 0 0 6px; font-size: 21px; font-weight: 700; letter-spacing: 0.2px;
          background: linear-gradient(180deg, #f7e08a, #c9962e); -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .v-sub { margin: 0 0 20px; color: #b9b9b9; font-size: 13px; }
        .v-field {
          display: flex; align-items: center; gap: 10px; padding: 7px 12px 7px 8px; border-radius: 12px;
          background: #0c0c0c; border: 1px solid rgba(212,175,55,0.6); transition: border-color .2s, box-shadow .2s;
        }
        .v-field:focus-within { border-color: #e8c766; box-shadow: 0 0 0 3px rgba(229,179,80,0.15); }
        .v-sel { border: none; outline: none; cursor: pointer; font-family: inherit; }
        .v-input {
          flex: 1; min-width: 0; width: 100%; padding: 8px 0; font-size: 16px; border: 0; outline: none; text-align: left;
          letter-spacing: 0.4px; box-sizing: border-box;
          background: transparent !important; color: #f2f2f2 !important; -webkit-text-fill-color: #f2f2f2 !important; caret-color: #e8c766;
        }
        .v-input::placeholder { color: #8a8a8a !important; -webkit-text-fill-color: #8a8a8a !important; opacity: 1; }
        .v-otp { margin-top: 10px; }
        .v-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; margin-top: 12px; box-sizing: border-box;
          background: linear-gradient(180deg, #f0cf6b, #b8862f); color: #1f1503; border: none; padding: 14px; border-radius: 12px;
          font-size: 15px; font-weight: 700; cursor: pointer; text-decoration: none; font-family: inherit;
          box-shadow: 0 8px 22px rgba(212,175,55,0.35);
        }
        .v-btn:active { transform: scale(0.99); }
        .v-btn:disabled { opacity: 0.6; cursor: wait; }
        .v-btn i { font-size: 19px; }
        .v-msg { font-size: 13px; margin-top: 8px; }
        .v-msg.err { color: #ff6b6b; }
        .v-trust { display: flex; justify-content: center; flex-wrap: wrap; gap: 6px 18px; margin-top: 16px; color: #b9b9b9; font-size: 11.5px; }
        .v-trust span { display: inline-flex; align-items: center; gap: 6px; }
        .v-trust span::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: #e8c766; }
        .v-install { width: 100%; max-width: 384px; }
        .v-install .ia-card.inline {
          background: #050505; color: #eee; border: 1px solid rgba(212,175,55,0.45); border-radius: 14px;
          padding: 8px 10px; gap: 12px; box-shadow: none;
        }
        .v-install .ia-card.inline .ia-icon { width: 44px; height: 44px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.35); }
        .v-install .ia-card.inline .ia-txt strong { color: #e8c766; font-size: 13.5px; }
        .v-install .ia-card.inline .ia-txt span { color: #b9b9b9; font-size: 11.5px; }
        .v-install .ia-card.inline .ia-btn { border-radius: 10px; padding: 9px 14px; font-size: 13px; }
        .v-install .ia-card.inline .ia-btn.done { background: rgba(212,175,55,0.15); color: #e8c766; }
`;

export default function VerifyPage() {
  const [name, setName] = useState("");
  const [guser, setGuser] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api("/api/chat/me").then((r) => {
      if (r.data?.success) window.location.replace("/chat");
    });
  }, []);

  const login = async () => {
    const username = guser.trim();
    if (!name.trim()) return setErr("Apna naam daalo");
    if (username.length < 3) return setErr("Game user name daalo (min 3 chars)");
    setLoading(true);
    setErr("");
    try {
      const r = await api("/api/verify-mobile", { method: "POST", body: { name: name.trim(), username, device_id: deviceId() } });
      if (r.data?.success) window.location.replace(r.data.redirect || "/chat");
      else setErr(r.data?.error || "Login nahi ho paya");
    } catch {
      setErr("Network error");
    }
    setLoading(false);
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="v-page">
        <div className="v-card">
          <img className="v-logo" src="/app/cashout9-logo.png" alt="Cashout9" />
          <div className="v-rule" />
          <h1 className="v-title">Cashout9 Customer Support</h1>
          <p className="v-sub">Enter your name and game user name to start chatting</p>
          <label className="v-field">
            <input
              className="v-input"
              type="text"
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              autoCapitalize="words"
              spellCheck={false}
              onKeyDown={(e) => e.key === "Enter" && login()}
            />
          </label>
          <div className="v-field v-otp">
            <input
              className="v-input"
              type="text"
              maxLength={30}
              value={guser}
              onChange={(e) => setGuser(e.target.value)}
              placeholder="Game user name"
              autoComplete="username"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              onKeyDown={(e) => e.key === "Enter" && login()}
            />
          </div>
          {err && <div className="v-msg err">{err}</div>}
          <button className="v-btn" onClick={login} disabled={loading}>
            <i className="fas fa-right-to-bracket" /> {loading ? "Please wait..." : "Login"}
          </button>
          <div className="v-trust">
            <span>Secure</span>
            <span>24/7 Support</span>
            <span>Instant reply</span>
          </div>
        </div>
        <div className="v-install">
          <InstallApp variant="inline" />
        </div>
      </div>
    </>
  );
}
