import { useState } from 'react'
import type { PropertyMedia } from '../lib/types'

export default function MediaGallery({ media }: { media: PropertyMedia[] }) {
  const sorted = [...media].sort((a, b) => a.sort_order - b.sort_order)
  const [activeIdx, setActiveIdx] = useState(0)
  const active = sorted[activeIdx]

  if (sorted.length === 0) {
    return <div className="h-72 md:h-[420px] bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">No media yet</div>
  }

  return (
    <div>
      <div className="h-72 md:h-[420px] bg-slate-100 rounded-2xl overflow-hidden">
        {active.media_type === 'video' ? (
          <video src={active.media_url} controls poster={active.thumbnail_url ?? undefined} className="w-full h-full object-cover" />
        ) : (
          <img src={active.media_url} alt="" className="w-full h-full object-cover" />
        )}
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
          {sorted.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setActiveIdx(idx)}
              className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                idx === activeIdx ? 'border-brand-600' : 'border-transparent'
              }`}
            >
              {m.media_type === 'video' ? (
                <div className="w-full h-full bg-navy flex items-center justify-center text-white text-xs">▶ video</div>
              ) : (
                <img src={m.media_url} alt="" className="w-full h-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
