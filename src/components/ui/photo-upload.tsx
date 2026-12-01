import { useEffect, useRef, useState } from "react";
import { Camera, ImagePlus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { compressPhoto, formatBytes, MAX_PHOTOS, MAX_TOTAL_BYTES } from "@/lib/consultationPhotos";

export type UploadedPhoto = { id: string; file: File; url: string; originalSize: number; sourceKey: string };

export function PhotoUpload({ value, onChange, onBusyChange }: {
  value: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  onBusyChange: (busy: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const current = useRef(value);
  current.current = value;
  const mounted = useRef(true);
  const busyRef = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const total = value.reduce((sum, photo) => sum + photo.file.size, 0);

  async function add(files: File[]) {
    if (busyRef.current) return;
    if (!files.length) return;
    if (current.current.length + files.length > MAX_PHOTOS) { setError(`You can add up to ${MAX_PHOTOS} photos. Remove one before adding another.`); return; }
    busyRef.current = true; setBusy(true); onBusyChange(true); setError("");
    const next = [...current.current];
    const errors: string[] = [];
    try {
      for (const source of files) {
        const sourceKey = `${source.name}-${source.size}-${source.lastModified}`;
        if (next.some(p => p.sourceKey === sourceKey)) { errors.push(`${source.name} is already added.`); continue; }
        try {
          const file = await compressPhoto(source);
          if (!mounted.current) break;
          if (next.reduce((sum, p) => sum + p.file.size, file.size) > MAX_TOTAL_BYTES) { errors.push("Your photos exceed the 8 MB total. Remove a photo and try again."); continue; }
          next.push({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file), originalSize: source.size, sourceKey });
        } catch (e) { errors.push(e instanceof Error ? e.message : `We couldn't read ${source.name}. Please choose a different photo.`); }
      }
      if (mounted.current) { onChange(next); setError(errors.join(" ")); }
      else next.filter(p => !current.current.some(old => old.id === p.id)).forEach(p => URL.revokeObjectURL(p.url));
    } finally {
      busyRef.current = false;
      if (mounted.current) { setBusy(false); onBusyChange(false); }
    }
  }
  function remove(id: string) {
    const photo = value.find(p => p.id === id);
    if (photo) URL.revokeObjectURL(photo.url);
    onChange(value.filter(p => p.id !== id)); setError("");
  }
  return <div className="photo-upload" aria-busy={busy}>
    <div className={`photo-drop ${dragging ? "photo-drop-active" : ""}`}
      onDragOver={e => { e.preventDefault(); if (!busy) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); void add(Array.from(e.dataTransfer.files)); }}>
      <div className="upload-symbol"><Camera size={26} strokeWidth={1.4} aria-hidden="true" /></div>
      <h3>Add a little more detail</h3>
      <p>Choose photos of your teeth or smile.<br />You can also drag and drop them here.</p>
      <Button type="button" variant="outline" onClick={() => input.current?.click()} disabled={busy || value.length >= MAX_PHOTOS}>
        {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />} {busy ? "Preparing your photos…" : "Choose photos"}
      </Button>
      <input ref={input} id="consultation-photos" className="sr-only" type="file" multiple accept="image/jpeg,image/png,image/webp" aria-label="Choose consultation photos"
        onChange={e => { void add(Array.from(e.target.files ?? [])); e.target.value = ""; }} disabled={busy} />
      <span className="upload-limits">JPG, PNG or WebP · Up to {MAX_PHOTOS} photos · 8 MB total after compression</span>
    </div>
    <div className="photo-upload-status" aria-live="polite">{busy ? "Resizing photos on your device. Please wait." : `${value.length} of ${MAX_PHOTOS} photos added · ${formatBytes(total)} of 8 MB`}</div>
    {error && <p role="alert" className="consultation-error">{error}</p>}
    {value.length > 0 && <ul className="photo-grid" aria-label="Selected photos">{value.map((photo, i) => <li key={photo.id}>
      <img src={photo.url} alt={`Your selected consultation photo ${i + 1}`} />
      <Button type="button" size="icon" variant="outline" className="remove-photo" aria-label={`Remove photo ${i + 1}`} disabled={busy} onClick={() => remove(photo.id)}><X /></Button>
      <div><span title={photo.file.name}>{photo.file.name}</span><small>{formatBytes(photo.file.size)}</small></div>
    </li>)}</ul>}
  </div>;
}
