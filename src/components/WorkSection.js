"use client";
import { useState } from "react";
import Icon from "./Icon";
import Preview from "./Preview";

export default function WorkSection({ w, cards }) {
  const [f, setF] = useState("all");
  const [n, setN] = useState(w.initial);
  const [open, setOpen] = useState(null);
  const list = cards.filter((x) => f === "all" || x.cat === f);
  const shown = list.slice(0, n);
  const chips = [{ id: "all", label: w.allLabel }, ...w.filters];
  return (
    <>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="pill">{w.badge}</span>
          <h2 id="work-h" className="h2 mt-4">
            {w.title}
          </h2>
        </div>
        {/* <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
          {chips.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={f === x.id}
              onClick={() => {
                setF(x.id);
                setN(w.initial);
              }}
              className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${f === x.id ? "bg-wine text-white" : "bg-sand text-ink hover:bg-sand2"}`}
            >
              {x.label}
            </button>
          ))}
        </div> */}
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {shown.map((x) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={() => setOpen(x)}
              aria-label={x.title || "Play video"}
              className="group relative block aspect-[11/21] w-full overflow-hidden rounded-[22px] md:rounded-[24px]"
            >
              {x.node}
            </button>
            {x.title && (
              <p className="mt-2 text-[13px] font-semibold">{x.title}</p>
            )}
          </li>
        ))}
      </ul>
      {(list.length > n || n > w.initial) && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setN(list.length > n ? n + w.initial : w.initial)}
            className="btn btn-dark"
          >
            {list.length > n ? w.more : w.less}
            <span className="dot">
              <Icon
                n="chevD"
                className={`h-4 w-4 ${list.length > n ? "" : "rotate-180"}`}
              />
            </span>
          </button>
        </div>
      )}
      <Preview item={open} onClose={() => setOpen(null)} />
    </>
  );
}
