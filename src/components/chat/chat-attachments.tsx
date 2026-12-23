import { Paperclip } from "lucide-react";

export function attachmentKind(url: string) {
  if (/\.(mp4|mov|webm)(\?|$)/i.test(url)) return "video";
  if (/\.(mp3|m4a|wav|ogg)(\?|$)/i.test(url)) return "audio";
  if (/\.(png|jpe?g|gif|webp|heic)(\?|$)/i.test(url)) return "image";
  return "file";
}

export function fileName(url: string) {
  try {
    return decodeURIComponent(url.split("/").pop()?.split("?")[0] ?? "Attachment");
  } catch {
    return "Attachment";
  }
}

export function MessageAttachment({ url }: { url: string }) {
  const kind = attachmentKind(url);
  if (kind === "image") {
    return (
      <img
        src={url}
        alt={fileName(url)}
        className="mt-1.5 max-h-52 w-auto rounded-lg border border-black/10 object-cover"
      />
    );
  }
  if (kind === "video") {
    return <video src={url} controls className="mt-1.5 max-h-52 w-full rounded-lg" />;
  }
  if (kind === "audio") {
    return <audio src={url} controls className="mt-1.5 w-full" />;
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold underline underline-offset-2"
    >
      <Paperclip className="h-3 w-3" />
      {fileName(url)}
    </a>
  );
}
