"use client";
import { useEffect, useState } from "react";
import { BrandLoading } from "@/components/BrandLoading";
import { projectVideoMaxMB } from "@/lib/content-rules";
import styles from "./Admin.module.css";
type MediaItem = {
  id: string;
  filename: string;
  alt: string;
  width: number;
  height: number;
};
export async function uploadMedia(
  file: File,
  video = false,
): Promise<MediaItem> {
  const max = video ? projectVideoMaxMB : 8;
  if (file.size > max * 1024 * 1024)
    throw new Error(`حداکثر حجم هر فایل ${max} مگابایت است`);
  const form = new FormData();
  form.set("file", file);
  const response = await fetch(video ? "/api/media?type=video" : "/api/media", {
    method: "POST",
    body: form,
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.id)
    throw new Error(result?.error || "بارگذاری فایل انجام نشد");
  return result;
}
export function MediaLibrary({
  onSelect,
  video = false,
  onBusy,
}: {
  onSelect?: (url: string) => void;
  video?: boolean;
  onBusy?: (busy: boolean) => void;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let active = true;
    fetch(video ? "/api/admin/media?type=video" : "/api/admin/media")
      .then(async (r) => {
        if (!r.ok) throw new Error("دریافت رسانه‌ها انجام نشد");
        return r.json();
      })
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((e) => {
        if (active) setMessage(e.message);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [video]);
  const path = (id: string) => "/media/" + id + (video ? ".mp4" : "");
  return (
    <div className={styles.panel}>
      <label>
        {video
          ? `افزودن ویدیوی MP4 تا ${projectVideoMaxMB.toLocaleString("fa-IR")} مگابایت`
          : "افزودن تصویر (JPEG، PNG یا WebP، حداکثر ۸ مگابایت)"}
        <input
          type="file"
          accept={video ? "video/mp4" : "image/jpeg,image/png,image/webp"}
          disabled={busy || !loaded}
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setBusy(true);
            onBusy?.(true);
            setMessage("");
            try {
              const result = await uploadMedia(file, video);
              setItems((previous) => [result, ...previous]);
              onSelect?.(path(result.id));
              setMessage("فایل ذخیره شد");
            } catch (e) {
              setMessage((e as Error).message);
            } finally {
              setBusy(false);
              onBusy?.(false);
              event.target.value = "";
            }
          }}
        />
      </label>
      {!loaded && <BrandLoading label="در حال دریافت رسانه‌ها…" />}
      {busy && <BrandLoading label="در حال بارگذاری فایل…" />}
      {message && (
        <p role="status" className={styles.message}>
          {message}
        </p>
      )}
      <div className={styles.mediaGrid}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (onSelect) onSelect(path(item.id));
              else
                void navigator.clipboard
                  ?.writeText(path(item.id))
                  .then(() => setMessage("مسیر فایل کپی شد"));
            }}
            title="انتخاب یا کپی مسیر"
          >
            {video ? (
              <strong dir="auto">{item.filename}</strong>
            ) : (
              <img
                src={"/media/" + item.id}
                alt={item.alt || item.filename}
                loading="lazy"
              />
            )}
            {!video && (
              <small>
                {item.width}×{item.height}
              </small>
            )}
            <small dir="ltr">{path(item.id)}</small>
          </button>
        ))}
      </div>
      {loaded && !busy && !message && items.length === 0 && (
        <p className={styles.empty}>هنوز فایلی اضافه نشده است</p>
      )}
    </div>
  );
}
