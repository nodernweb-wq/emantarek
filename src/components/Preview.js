"use client";
import { useEffect, useRef } from "react";
import Icon from "./Icon";

// Lightbox (native <dialog>) playing the item's video.
export default function Preview({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (item && ref.current && !ref.current.open) ref.current.showModal(); }, [item]);
  if (!item) return null;
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={item.title || "Video"} className="dlg m-auto w-[min(92vw,380px)]">
      <div className="relative overflow-hidden rounded-3xl bg-black">
        {item.video ? <video src={item.video} controls autoPlay playsInline preload="metadata" className="max-h-[84vh] w-full object-contain" /> : <div className="grid aspect-[9/16] place-items-center text-white/70">No video yet</div>}
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="circle absolute right-3 top-3 bg-black/50 backdrop-blur"><Icon n="close" className="h-4 w-4" /></button>
      </div>
    </dialog>
  );
}
