"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LectureSegment } from "@/data/journalEntry";

type Props = {
  src: string;
  poster?: string;
  segments: LectureSegment[];
};

export function LectureVideo({ src, poster, segments }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeSegment, setActiveSegment] = useState(segments[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const segmentLookup = useMemo(
    () =>
      segments.map((segment, index) => ({
        ...segment,
        index,
      })),
    [segments],
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const currentTime = video.currentTime;
      const currentSegment =
        segmentLookup.find(
          (segment) => currentTime >= segment.start && currentTime < segment.end,
        ) ?? segmentLookup.at(-1);
      if (currentSegment && currentSegment.id !== activeSegment.id) {
        setActiveSegment(currentSegment);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, [activeSegment.id, segmentLookup]);

  const handleScrubTo = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    void video.play();
  };

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
      <div className="relative">
        <video
          ref={videoRef}
          className="h-full w-full bg-slate-900 object-cover"
          src={src}
          poster={poster}
          controls
        />
        <div className="absolute left-4 top-4 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-100 backdrop-blur-sm">
          Journal Entry Lecture
        </div>
      </div>

      <div className="grid gap-6 p-8 sm:grid-cols-5 sm:gap-10">
        <div className="space-y-3 sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            Session Outline
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">
            From Source Document to Ledger
          </h2>
          <p className="text-sm text-slate-600">
            Jump to any chapter to follow the complete workflow. Each moment is
            timestamped so you can revisit tricky steps when preparing your own
            entries.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:col-span-3">
          {segmentLookup.map((segment) => {
            const isActive = segment.id === activeSegment.id;
            return (
              <button
                key={segment.id}
                className={`flex w-full cursor-pointer items-start gap-4 rounded-xl p-3 text-left transition-colors ${
                  isActive
                    ? "bg-white shadow-inner shadow-blue-100 ring-2 ring-blue-500/80"
                    : "hover:bg-white"
                }`}
                onClick={() => handleScrubTo(segment.start)}
              >
                <div
                  className={`flex h-10 w-10 flex-none items-center justify-center rounded-full border text-sm font-semibold ${
                    isActive
                      ? "border-blue-500 bg-blue-500 text-white"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {segment.index + 1}
                </div>
                <div className="space-y-1">
                  <p
                    className={`font-semibold ${
                      isActive ? "text-blue-600" : "text-slate-900"
                    }`}
                  >
                    {segment.title}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-tight text-slate-500">
                    {formatTime(segment.start)} – {formatTime(segment.end)}
                  </p>
                  <p className="text-sm text-slate-600">{segment.summary}</p>
                  <ul className="list-disc space-y-1 pl-4 text-xs text-slate-500">
                    {segment.takeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/70 px-8 py-4 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-blue-500" />
          {isPlaying ? "Now Playing" : "Paused"}:{" "}
          <span className="font-medium text-slate-900">
            {activeSegment.title}
          </span>
        </div>
        <button
          className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-slate-700"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              void video.play();
            } else {
              video.pause();
            }
          }}
        >
          {isPlaying ? "Pause" : "Resume"}
        </button>
      </div>
    </div>
  );
}

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${secs}`;
};
