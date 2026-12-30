import { readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { resolve, join } from "node:path";
import { database } from "@/server/db";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: name } = await params;
  const video = name.endsWith(".mp4");
  const id = video ? name.slice(0, -4) : name;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response(null, { status: 404 });
  try {
    const media = await database().media.findUnique({ where: { id } });
    if (!media || media.mimeType !== (video ? "video/mp4" : "image/webp"))
      return new Response(null, { status: 404 });
    const root = resolve(
      /* turbopackIgnore: true */ process.env.MEDIA_ROOT || "storage/media",
    );
    if (video) {
      const { size } = media;
      const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
      const start = range
        ? range[1]
          ? Number(range[1])
          : Math.max(0, size - Number(range[2]))
        : 0;
      const end =
        range?.[1] && range[2]
          ? Math.min(Number(range[2]), size - 1)
          : size - 1;
      if (start > end || start >= size)
        return new Response(null, {
          status: 416,
          headers: { "Content-Range": "bytes */" + size },
        });
      const stream = createReadStream(join(root, name), { start, end });
      return new Response(Readable.toWeb(stream) as ReadableStream, {
        status: range ? 206 : 200,
        headers: {
          "Content-Type": "video/mp4",
          "Accept-Ranges": "bytes",
          "Content-Length": String(end - start + 1),
          ...(range && { "Content-Range": `bytes ${start}-${end}/${size}` }),
          "Cache-Control": "public,max-age=31536000,immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    const bytes = await readFile(join(root, id + ".webp"));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "image/webp",
        "Content-Length": String(bytes.length),
        "Cache-Control": "public,max-age=31536000,immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
