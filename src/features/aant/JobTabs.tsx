"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { AantBot, type Mood } from "./Bots";

type Jobs = Dictionary["aant"]["jobs"];

const JOB_MOODS: readonly Mood[] = ["question", "work", "star", "happy", "neutral"];

export function JobTabs({ jobs, placeholder }: { jobs: Jobs; placeholder: string }) {
  const [active, setActive] = useState(0);
  const [pickedAction, setPickedAction] = useState<string | null>(null);
  const job = jobs.items[active];
  const mood = JOB_MOODS[active % JOB_MOODS.length];

  const selectTab = (index: number) => {
    setActive(index);
    setPickedAction(null);
  };

  return (
    <div className="mx-auto grid max-w-[1060px] items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12 lg:gap-20">
      <div className="flex min-w-0 flex-col gap-6 md:gap-8">
        <h2 data-aant-split className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal tracking-[-0.045em] text-balance">
          {jobs.title}
        </h2>
        <div className="flex max-w-[420px] flex-wrap gap-2" role="tablist" aria-label={jobs.title}>
          {jobs.items.map((j, i) => {
            const tabMood = JOB_MOODS[i % JOB_MOODS.length];
            const isSelected = i === active;
            return (
              <button
                key={j.t}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectTab(i)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors duration-200 ${
                  isSelected
                    ? "border-white/28 bg-[#272727] text-white"
                    : "border-white/14 text-[#b6b6b2] hover:border-white/28 hover:text-white"
                }`}
              >
                {isSelected && <AantBot face size={16} mood={tabMood} glow={false} className="grayscale" />}
                {j.t}
              </button>
            );
          })}
        </div>
        <p key={active} className="aant-msg-in m-0 max-w-[460px] text-[17px] leading-relaxed text-[#adada8]">
          <span className="text-paper">{job.lead}</span> {job.d}
        </p>
        <span className="font-mono text-[11px] text-faint">{jobs.note}</span>
      </div>

      <div className="mx-auto flex min-h-[540px] w-full max-w-[312px] flex-col rounded-[44px] border-4 border-[#3c3c3c] bg-[#1c1c1c] p-3 md:min-h-[600px]">
        <div className="mx-auto mb-5 h-7 w-24 rounded-full bg-[#080808]" />
        <div className="mb-4 flex justify-center">
          <span className="flex items-center gap-2 rounded-full border border-white/15 bg-[#292929] px-3 py-1 text-[12px] text-paper">
            <AantBot face size={18} mood={mood} glow={false} className="grayscale" />
            {job.t}
          </span>
        </div>
        <div key={active} className="flex min-w-0 flex-1 flex-col gap-3 px-1">
          <div className="aant-msg-in max-w-[85%] self-end rounded-2xl bg-[#e6e6e2] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#181818]">
            {job.user}
          </div>
          <div className="aant-msg-in flex min-w-0 max-w-[95%] items-start gap-2 rounded-2xl bg-[#282828] p-3" style={{ animationDelay: "0.22s" }}>
            <AantBot face size={18} mood={mood} glow={false} className="mt-0.5 shrink-0 grayscale" />
            <div className="flex min-w-0 flex-col gap-2.5">
              <p className="m-0 text-[13px] leading-relaxed text-[#e3e3df]">
                {job.bot}
              </p>
              <div className="flex flex-wrap gap-2">
                {job.actions.map((a, i) => {
                  const chosen = pickedAction === a;
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setPickedAction(a)}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-200 ${
                        chosen
                          ? "border-white/25 bg-[#454545] font-medium text-white"
                          : i === 0
                            ? "border-transparent bg-paper text-black hover:bg-[#d4d4d0]"
                            : "border-white/18 text-paper hover:border-white/40"
                      }`}
                    >
                      {chosen ? `✓ ${a}` : a}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-full border border-white/12 bg-[#262626] px-3 py-2 text-[12px] text-[#a3a3a0]">
          <span>+</span>
          <span className="flex-1">{placeholder}</span>
          <span className="flex size-6 items-center justify-center rounded-full bg-[#393939] text-[11px] font-semibold text-paper">↑</span>
        </div>
      </div>
    </div>
  );
}
