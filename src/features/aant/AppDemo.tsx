"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { AantBot, BotAvatar, type Mood } from "./Bots";
import "./demo.css";

type Copy = Dictionary["aant"]["app"];
type Message = { role: "user" | "agent"; text: string };

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const ICONS = {
  bots: "M4 6h8v6H4zM8 6V4M6.5 9h.01M9.5 9h.01",
  routines: "M8 4v4l2.5 1.5M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0Z",
  accounts: "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 14c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5",
  profiles: "M8 2 2 5l6 3 6-3-6-3ZM2 8l6 3 6-3M2 11l6 3 6-3",
  connectors: "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM11 9v4M9 11h4",
  settings: "M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4",
};

export function AppDemo({ copy }: { copy: Copy }) {
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [mode, setMode] = useState<"luna" | "sol">("luna");
  const [activeTitle, setActiveTitle] = useState(copy.newChat);
  const modeGroup = useId();
  const replyTimer = useRef<number | undefined>(undefined);
  const scroller = useRef<HTMLDivElement>(null);
  const followTail = useRef(true);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);
  useLayoutEffect(() => {
    const pane = scroller.current;
    // Keep the latest reply in view without restarting a scroll animation at every update.
    if (pane && followTail.current) pane.scrollTop = pane.scrollHeight;
  }, [msgs]);

  const activeMood: Mood = typing ? "star" : draft.trim().length > 0 ? "question" : "happy";

  function ask(q: string) {
    if (typing || !q.trim()) return;
    const full = copy.prompts.find((p) => p.q === q)?.a ?? copy.fallback;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    followTail.current = true;
    setActiveTitle(q);
    setDraft("");
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "agent", text: reducedMotion ? full : "" }]);
    if (reducedMotion) return;

    setTyping(true);
    const words = full.match(/\S+\s*|\s+/g) ?? [];
    let i = 0;
    let text = "";
    const tick = () => {
      text += words.slice(i, i + 4).join("");
      i += 4;
      const chunk = text;
      setMsgs((m) => [...m.slice(0, -1), { role: "agent", text: chunk }]);
      if (i < words.length) replyTimer.current = window.setTimeout(tick, 90);
      else setTyping(false);
    };
    replyTimer.current = window.setTimeout(tick, 380);
  }

  function openHistory(title: string, reply: string) {
    window.clearTimeout(replyTimer.current);
    followTail.current = true;
    setTyping(false);
    setActiveTitle(title);
    setMsgs([
      { role: "user", text: title },
      { role: "agent", text: reply },
    ]);
  }

  function resetChat() {
    window.clearTimeout(replyTimer.current);
    followTail.current = true;
    setTyping(false);
    setMsgs([]);
    setActiveTitle(copy.newChat);
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const nav = (key: keyof typeof ICONS, label: string, badge?: number) => (
    <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-[#c9c9c5]">
      <Icon d={ICONS[key]} />
      <span className="flex-1">{label}</span>
      {badge && <span className="rounded-full bg-aant/20 px-1.5 text-[10px] text-[#8ef9ff]">{badge}</span>}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#1d1d1d] text-left">
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#171717] px-4 py-2.5">
        <BotAvatar size={16} mood={activeMood} />
        <span className="text-[12px] text-paper">Aant</span>
        <span className="ml-auto flex gap-3 text-faint">
          <span className="h-px w-2.5 self-center bg-current" />
          <span className="size-2.5 rounded-[2px] border border-current" />
        </span>
      </div>

      <div className="grid h-[min(600px,72vh)] md:grid-cols-[236px_1fr]">
        <aside className="hidden min-h-0 flex-col gap-1 overflow-y-auto border-r border-white/8 bg-[#171717] p-3 md:flex" data-lenis-prevent>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1.5 text-[12px] text-faint">
              <Icon d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM14 14l-3.5-3.5" />
              {copy.search}
            </div>
            <button
              type="button"
              onClick={resetChat}
              aria-label={copy.newChat}
              className="flex size-7 cursor-pointer items-center justify-center rounded-lg border border-white/8 text-faint transition-colors hover:border-aant/40 hover:text-[#8ef9ff]"
            >
              +
            </button>
          </div>
          <div className="mb-3 flex gap-3 border-b border-white/6 pb-3">
            <button type="button" onClick={resetChat} className="flex cursor-pointer flex-col items-center gap-1">
              <BotAvatar size={40} mood={activeMood} />
              <span className="text-[11px] text-paper">Aant</span>
              <span className="-mt-1 text-[9px] text-faint">{copy.main}</span>
            </button>
            <div className="flex flex-col items-center gap-1">
              <span className="flex size-10 items-center justify-center rounded-full border border-dashed border-white/20 text-faint">+</span>
              <span className="text-[11px] text-[#c9c9c5]">{copy.addBot}</span>
              <span className="-mt-1 text-[9px] text-faint">{copy.specialist}</span>
            </div>
          </div>
          {nav("bots", copy.bots)}
          {nav("routines", copy.routines, 1)}
          <div className="my-2 flex flex-col gap-1 border-y border-white/6 py-2">
            {copy.history.map((h) => (
              <button
                key={h.t}
                type="button"
                onClick={() => openHistory(h.t, h.d)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors ${
                  activeTitle === h.t ? "bg-aant/12" : "hover:bg-white/[0.04]"
                }`}
              >
                <BotAvatar size={26} mood="neutral" />
                <div className="min-w-0">
                  <p className="m-0 truncate text-[12px] text-paper">{h.t}</p>
                  <p className="m-0 truncate text-[11px] text-faint">{h.d}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-auto flex flex-col">
            {nav("accounts", copy.accounts)}
            {nav("profiles", copy.profiles)}
            {nav("connectors", copy.connectors)}
            {nav("settings", copy.settings)}
          </div>
        </aside>

        <section className="flex min-h-0 min-w-0 flex-col">
          <header className="flex items-center gap-2.5 border-b border-white/6 px-4 py-2.5">
            <BotAvatar size={26} mood={activeMood} />
            <div className="min-w-0 flex-1">
              <p className="m-0 truncate text-[13px] text-paper">{activeTitle}</p>
              <p className="m-0 text-[11px] text-faint">Aant</p>
            </div>
            {msgs.length > 0 && (
              <button
                type="button"
                onClick={resetChat}
                className="cursor-pointer rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-dim transition-colors hover:border-aant/50 hover:text-[#8ef9ff]"
              >
                + {copy.newChat}
              </button>
            )}
          </header>

          <div role="status" className="sr-only">
            {typing ? copy.thinking : msgs.at(-1)?.text}
          </div>
          <div
            ref={scroller}
            onScroll={(e) => {
              const { scrollHeight, scrollTop, clientHeight } = e.currentTarget;
              followTail.current = scrollHeight - scrollTop - clientHeight < 32;
            }}
            className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-5 py-6"
            data-lenis-prevent
          >
            {msgs.length === 0 ? (
              <div className="aant-demo-arrive m-auto flex flex-col items-center gap-3 text-center">
                <AantBot size={84} mood={activeMood} mark={false} glow={false} />
                <p className="m-0 mt-1 text-[clamp(18px,2vw,24px)] font-medium text-paper">{copy.greeting}</p>
                <p className="m-0 text-[13px] text-dim">{copy.greetingSub}</p>
                <div className="mt-2 flex max-w-[440px] flex-wrap justify-center gap-2">
                  {copy.prompts.map((p) => (
                    <button
                      key={p.q}
                      type="button"
                      onClick={() => ask(p.q)}
                      className="cursor-pointer rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[12px] text-[#d2e4ee] transition-colors duration-200 hover:border-aant/60 hover:bg-aant/10 hover:text-white"
                    >
                      <span className="mr-1.5 text-[#7ef9ff]">✦</span>
                      {p.q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              msgs.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="aant-demo-arrive max-w-[78%] self-end rounded-2xl border border-white/8 bg-[#121c2b] px-4 py-2.5 text-[14px] leading-normal [overflow-wrap:anywhere] text-paper">
                    {m.text}
                  </div>
                ) : (
                  <div key={i} className="aant-demo-arrive flex max-w-[88%] items-start gap-3">
                    <BotAvatar size={24} mood={m.text ? "happy" : "star"} className="mt-0.5" />
                    {m.text ? (
                      <p className="aant-demo-reply-text m-0 min-w-0 text-[14px] leading-[1.6] font-light [overflow-wrap:anywhere] text-[#dcecf5]">{m.text}</p>
                    ) : (
                      <span className="flex items-center gap-2 pt-1 text-[12px] text-dim">
                        <span className="flex gap-1" aria-hidden>
                          {[0, 1, 2].map((d) => (
                            <span key={d} className="aant-demo-thinking-dot size-1.5 rounded-full bg-aant" style={{ animationDelay: `${d * 0.18}s` }} />
                          ))}
                        </span>
                        {copy.thinking}
                      </span>
                    )}
                  </div>
                ),
              )
            )}
          </div>

          <form
            onSubmit={onSubmit}
            className="m-3 mt-0 flex items-center gap-2 rounded-2xl border border-aant/30 bg-[#061124] py-1.5 pr-1.5 pl-3 transition-colors focus-within:border-aant/70 focus-within:shadow-[0_0_24px_-6px_rgba(31,209,255,.45)]"
          >
            <span className="text-faint">+</span>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              className="min-w-0 flex-1 bg-transparent py-1.5 text-[14px] text-paper outline-none placeholder:text-faint"
            />
            <div className="aant-demo-mode-picker relative isolate hidden grid-cols-2 rounded-full border border-white/10 bg-black/30 p-0.5 text-[11px] sm:grid" data-mode={mode}>
              {(["luna", "sol"] as const).map((m) => (
                <label key={m} className="relative cursor-pointer text-center">
                  <input
                    type="radio"
                    name={modeGroup}
                    checked={mode === m}
                    onChange={() => setMode(m)}
                    className="peer sr-only"
                  />
                  <span className={`block whitespace-nowrap rounded-full px-2.5 py-1 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-aant ${
                    mode === m ? (m === "luna" ? "text-[#9ef8ff]" : "text-[#f2c66d]") : "text-dim hover:text-paper"
                  }`}>
                    <span aria-hidden>{m === "luna" ? "☾" : "☀"}</span> {copy[m]}
                  </span>
                </label>
              ))}
            </div>
            <button
              type="submit"
              aria-label={copy.send}
              className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full bg-aant text-[#03101f] font-semibold motion-safe:transition-transform motion-safe:hover:scale-105"
            >
              ↑
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
