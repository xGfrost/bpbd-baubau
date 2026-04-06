"use client";

import dynamic from "next/dynamic";

const CommentSection = dynamic(
  () => import("./comment-section").then((mod) => mod.CommentSection),
  {
    ssr: false,
    loading: () => (
      <div className="mt-12 pt-10 border-t border-border">
        <div className="h-40 animate-pulse bg-muted rounded-xl" />
      </div>
    ),
  },
);

export function CommentWrapper() {
  return <CommentSection />;
}
