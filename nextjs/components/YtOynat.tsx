"use client";
import { useState } from "react";

export default function YtOynat({ id, baslik }: { id: string; baslik: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return <iframe className="yt-cerceve" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen title={baslik} />;
  return (
    <button className="yt-oynat" type="button" aria-label="Belgeseli oynat" onClick={() => setOn(true)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt={baslik} loading="lazy"
        onError={(e) => { const i = e.currentTarget; if (i.src.includes("maxres")) i.src = i.src.replace("maxresdefault", "hqdefault"); }} />
      <i className="oynat" aria-hidden="true" />
    </button>
  );
}
