"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import styles from "@/app/platforms/hrms-portal/hrms.module.css";
import { hrmsModules } from "./hrmsModules";
import { Screenshot, ScreenTour } from "./ScreenTour";

export default function HrmsExplorer() {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const current = hrmsModules[selected];
  const count = hrmsModules.length;

  function move(delta: number) {
    setSelected((index) => (index + delta + count) % count);
  }

  return (
    <section id="modules" aria-labelledby="modules-title" className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-4">
        <h2 id="modules-title" className="w-full text-2xl font-bold sm:w-auto sm:text-3xl md:text-4xl">Explore HRMS modules</h2>
        <select aria-label="Choose HRMS module" value={selected} onChange={(event) => setSelected(Number(event.target.value))}
          className="h-11 min-w-0 flex-1 rounded-lg border border-blue-200 bg-blue-50 px-1 text-sm font-semibold text-primary sm:order-last sm:basis-full sm:px-3 lg:hidden">
          {hrmsModules.map(({ id, name }, index) => <option key={id} value={index}>{name}</option>)}
        </select>
        <div className="flex items-center gap-2">
          <span className="mr-2 hidden text-sm font-semibold tabular-nums text-slate-500 sm:inline">
            <span className="text-primary">{String(selected + 1).padStart(2, "0")}</span> / {count}
          </span>
          <button type="button" className={styles.iconButton + " border border-slate-200"} aria-label="Previous module"
            title="Previous module" onClick={() => move(-1)}>
            <ChevronLeft size={19} />
          </button>
          <button type="button" className={styles.iconButton + " border border-slate-200"} aria-label="Next module"
            title="Next module" onClick={() => move(1)}>
            <ChevronRight size={19} />
          </button>
        </div>
      </div>

      <div className="mt-5 grid items-start lg:mt-8 lg:grid-cols-[256px_minmax(0,1fr)] lg:gap-10">
        <div className="hidden gap-1 lg:grid" role="group" aria-label="Choose HRMS module">
          {hrmsModules.map(({ id, icon: Icon, name }, index) => (
            <button type="button" key={id} aria-pressed={index === selected} onClick={() => setSelected(index)}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-left text-[15px] font-medium text-slate-600 hover:bg-slate-50 aria-pressed:bg-blue-50 aria-pressed:font-semibold aria-pressed:text-primary">
              <Icon size={19} aria-hidden="true" />
              {name}
              {selected === index && <ChevronRight className="ml-auto" size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>

        <div className="relative flex min-w-0 flex-col">
          <h3 className="min-h-10 pr-12 text-xl font-semibold sm:text-2xl" aria-live="polite">{current.title}</h3>
          <p className="mt-1 text-[15px] leading-6 text-slate-600">{current.description}</p>
          <ul className="order-last mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:order-none">
            {current.features.map((feature) => (
              <li key={feature} className="flex items-center gap-1.5">
                <Check size={16} className="text-teal-600" strokeWidth={2.5} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <button type="button" className={styles.modulePreview} aria-label="Expand module preview"
            title="Expand module preview" aria-haspopup="dialog" onClick={() => setExpanded(true)}>
            <span className={styles.iconButton + " absolute right-0 top-0 size-10 border border-slate-200"}>
              <Maximize2 size={17} />
            </span>
            <Screenshot screen={current} />
          </button>
        </div>
      </div>
      {expanded && <ScreenTour screens={hrmsModules} startIndex={selected} onClose={() => setExpanded(false)} />}
    </section>
  );
}
