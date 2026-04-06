"use client";

import { useState } from "react";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";
import { Button } from "@/components/ui/button";
import { Send, MessageSquare, User } from "lucide-react";

interface Comment {
  id: string;
  author: string;
  date: string;
  html: string;
}

const dummyComments: Comment[] = [
  {
    id: "1",
    author: "Wa Ode Siti",
    date: "5 April 2026, 10:32",
    html: "<p>Terima kasih BPBD atas informasinya. Sangat bermanfaat untuk warga di lingkungan kami.</p>",
  },
  {
    id: "2",
    author: "La Ode Muh. Akbar",
    date: "5 April 2026, 14:15",
    html: "<p>Apakah akan ada pelatihan serupa di <strong>Kecamatan Betoambari</strong>? Warga di sini juga sangat membutuhkan edukasi tanggap darurat.</p>",
  },
];

export function CommentSection() {
  const [comments, setComments] = useState<Comment[]>(dummyComments);
  const [submitting, setSubmitting] = useState(false);

  const editor = useCreateBlockNote();

  const handleSubmit = async () => {
    const html = await editor.blocksToHTMLLossy(editor.document);
    const textContent = editor.document
      .map((block) => {
        if ("text" in block.content?.[0]) return block.content[0].text;
        return "";
      })
      .join("");

    if (!textContent.trim()) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));

    const newComment: Comment = {
      id: String(Date.now()),
      author: "Pengguna",
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      html,
    };

    setComments((prev) => [...prev, newComment]);
    editor.removeBlocks(editor.document);
    setSubmitting(false);
  };

  return (
    <section className="mt-12 pt-10 border-t border-border">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold text-foreground">
          Komentar ({comments.length})
        </h2>
      </div>

      {/* Existing comments */}
      <div className="space-y-5 mb-8">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary mt-0.5">
              <User className="h-3.5 w-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-semibold text-foreground">
                  {comment.author}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {comment.date}
                </span>
              </div>
              <div
                className="text-sm text-muted-foreground leading-relaxed prose prose-sm max-w-none prose-p:my-1"
                dangerouslySetInnerHTML={{ __html: comment.html }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Editor */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-muted/30">
          <p className="text-xs font-semibold text-foreground">
            Tulis komentar
          </p>
        </div>
        <div className="min-h-[120px] [&_.bn-container]:border-0 [&_.bn-editor]:min-h-[100px] [&_.bn-editor]:text-sm">
          <BlockNoteView editor={editor} theme="light" />
        </div>
        <div className="flex justify-end px-4 py-3 border-t border-border bg-muted/30">
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            size="sm"
            className="bg-primary text-white hover:bg-primary/90"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Mengirim...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send className="h-3.5 w-3.5" />
                Kirim Komentar
              </span>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
