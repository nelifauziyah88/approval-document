"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { REQUESTOR_USER_NAME } from "../data/dashboardData";

export type SignatureMode = "draw" | "upload";

export interface DigitalSignaturePayload {
  mode: SignatureMode;
  dataUrl: string;
}

export interface DigitalSignatureFormProps {
  onSave?: (payload: DigitalSignaturePayload) => void | Promise<void>;
  dashboardHref?: string;
}

const PEN_COLORS = [
  { id: "navy", label: "Navy Ink", value: "#0F1F4D" },
  { id: "black", label: "Black Ink", value: "#0F172A" },
  { id: "blue", label: "Royal Blue", value: "#003EFF" },
];

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function DigitalSignatureForm({
  onSave,
  dashboardHref = "/requestor",
}: DigitalSignatureFormProps) {
  const [mode, setMode] = React.useState<SignatureMode>("draw");
  const [penColor, setPenColor] = React.useState<string>(PEN_COLORS[0].value);
  const [hasDrawn, setHasDrawn] = React.useState(false);
  const [drawnPreviewUrl, setDrawnPreviewUrl] = React.useState<string | null>(
    null
  );

  const [uploadedDataUrl, setUploadedDataUrl] = React.useState<string | null>(
    null
  );
  const [uploadedFileName, setUploadedFileName] = React.useState<string | null>(
    null
  );

  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [savedSignatureUrl, setSavedSignatureUrl] = React.useState<
    string | null
  >(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const isDrawingRef = React.useRef(false);
  const hasDrawnRef = React.useRef(false);

  const syncCanvasResolution = React.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const dpr = window.devicePixelRatio || 1;
    const targetWidth = Math.round(rect.width * dpr);
    const targetHeight = Math.round(rect.height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      const ctx = canvas.getContext("2d");
      const previousData = hasDrawn ? canvas.toDataURL("image/png") : null;

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = penColor;

        if (previousData) {
          const img = new window.Image();
          img.onload = () => {
            ctx.drawImage(img, 0, 0, rect.width, rect.height);
          };
          img.src = previousData;
        }
      }
    }
  }, [hasDrawn, penColor]);

  React.useEffect(() => {
    if (mode !== "draw") {
      return;
    }

    syncCanvasResolution();
    window.addEventListener("resize", syncCanvasResolution);
    return () => {
      window.removeEventListener("resize", syncCanvasResolution);
    };
  }, [mode, syncCanvasResolution]);

  const getPointerCoordinates = (
    event: React.PointerEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return { x: 0, y: 0 };
    }
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }

    syncCanvasResolution();
    event.currentTarget.setPointerCapture(event.pointerId);

    const { x, y } = getPointerCoordinates(event);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);

    isDrawingRef.current = true;
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }

    const { x, y } = getPointerCoordinates(event);
    ctx.lineTo(x, y);
    ctx.stroke();

    if (!hasDrawnRef.current) {
      hasDrawnRef.current = true;
      setHasDrawn(true);
    }
  };

  const finalizeStroke = () => {
    if (!isDrawingRef.current) {
      return;
    }
    isDrawingRef.current = false;

    const canvas = canvasRef.current;
    if (canvas && hasDrawnRef.current) {
      setDrawnPreviewUrl(canvas.toDataURL("image/png"));
    }
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    hasDrawnRef.current = false;
    setHasDrawn(false);
    setDrawnPreviewUrl(null);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setErrorMessage("Please upload a valid PNG, JPG, or WEBP image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage("Image file size must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedDataUrl(reader.result);
        setUploadedFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveUploadedFile = () => {
    setUploadedDataUrl(null);
    setUploadedFileName(null);
    setErrorMessage(null);
    setStatusMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const activePreviewUrl = mode === "draw" ? drawnPreviewUrl : uploadedDataUrl;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const dataUrl =
      mode === "draw"
        ? hasDrawn && canvasRef.current
          ? canvasRef.current.toDataURL("image/png")
          : null
        : uploadedDataUrl;

    if (!dataUrl) {
      setErrorMessage(
        mode === "draw"
          ? "Please draw your signature on the pad before saving."
          : "Please upload a signature image before saving."
      );
      return;
    }

    if (!onSave) {
      setSavedSignatureUrl(dataUrl);
      setStatusMessage(
        "Digital signature is ready. Backend integration is not connected yet."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await onSave({ mode, dataUrl });
      setSavedSignatureUrl(dataUrl);
      setStatusMessage("Your digital signature has been saved.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to save digital signature. Please try again.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewDisplayUrl = activePreviewUrl ?? savedSignatureUrl;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <section
        aria-label="Digital signature editor"
        className="rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-7"
      >
        <div
          role="tablist"
          aria-label="Signature input method"
          className="mb-5 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "draw"}
            onClick={() => {
              setMode("draw");
              setErrorMessage(null);
              setStatusMessage(null);
            }}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-[13px] font-medium transition-all ${
              mode === "draw"
                ? "bg-white text-[#003EFF] shadow-2xs ring-1 ring-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Draw Signature
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "upload"}
            onClick={() => {
              setMode("upload");
              setErrorMessage(null);
              setStatusMessage(null);
            }}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-[13px] font-medium transition-all ${
              mode === "upload"
                ? "bg-white text-[#003EFF] shadow-2xs ring-1 ring-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Upload Image
          </button>
        </div>

        {statusMessage ? (
          <div
            role="status"
            className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[13px] leading-snug text-[#003EFF]"
          >
            {statusMessage}
          </div>
        ) : null}

        {errorMessage ? (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
          >
            {errorMessage}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate>
          {mode === "draw" ? (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12.5px] font-medium text-slate-600">
                    Ink Color:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {PEN_COLORS.map((color) => (
                      <button
                        key={color.id}
                        type="button"
                        aria-label={color.label}
                        title={color.label}
                        onClick={() => setPenColor(color.value)}
                        className={`h-6 w-6 cursor-pointer rounded-full border-2 transition-transform ${
                          penColor === color.value
                            ? "scale-110 border-[#003EFF] ring-2 ring-[#003EFF]/20"
                            : "border-white ring-1 ring-slate-300"
                        }`}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClearCanvas}
                  className="cursor-pointer text-[12.5px] font-medium text-slate-500 underline underline-offset-2 transition-colors hover:text-slate-800"
                >
                  Clear Pad
                </button>
              </div>

              <div className="relative h-56 w-full overflow-hidden rounded-xl border border-dashed border-[#7A96C2] bg-slate-50/50">
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finalizeStroke}
                  onPointerCancel={finalizeStroke}
                  className="h-full w-full cursor-crosshair touch-none"
                />

                {!hasDrawn ? (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <p className="text-[13px] font-medium text-slate-400">
                      Draw your signature here
                    </p>
                    <p className="mt-1 text-[11.5px] text-slate-400">
                      Use your mouse or touchscreen
                    </p>
                  </div>
                ) : null}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 bottom-7 border-b border-dashed border-slate-300"
                />
              </div>
            </div>
          ) : (
            <div>
              <input
                ref={fileInputRef}
                id="signature-file-input"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />

              {!uploadedDataUrl ? (
                <label
                  htmlFor="signature-file-input"
                  className="flex h-56 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#7A96C2] bg-slate-50/50 px-6 text-center transition-colors hover:border-[#003EFF] hover:bg-blue-50/30"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#003EFF]/10 text-[#003EFF]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </span>
                  <span className="mt-3 text-[13.5px] font-semibold text-slate-700">
                    Click to upload signature image
                  </span>
                  <span className="mt-1 text-[12px] text-slate-500">
                    PNG, JPG, or WEBP up to 2 MB (transparent PNG recommended)
                  </span>
                </label>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                  <div className="flex h-44 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-3">
                    <Image
                      src={uploadedDataUrl}
                      alt="Uploaded signature preview"
                      width={400}
                      height={160}
                      unoptimized
                      className="h-auto max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="truncate text-[12.5px] font-medium text-slate-600">
                      {uploadedFileName}
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveUploadedFile}
                      className="shrink-0 cursor-pointer text-[12.5px] font-medium text-rose-600 underline underline-offset-2 hover:text-rose-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={dashboardHref}
              className="text-[13px] font-medium text-slate-600 underline underline-offset-2 transition-colors hover:text-[#003EFF]"
            >
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="secondary"
                onClick={
                  mode === "draw" ? handleClearCanvas : handleRemoveUploadedFile
                }
              >
                Reset
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Save Signature
              </Button>
            </div>
          </div>
        </form>
      </section>

      <aside
        aria-label="Signature preview"
        className="flex flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[16px] font-bold text-slate-900">
            Signature Preview
          </h2>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${
              savedSignatureUrl
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                : previewDisplayUrl
                  ? "bg-[#003EFF]/10 text-[#003EFF] ring-[#003EFF]/25"
                  : "bg-slate-100 text-slate-500 ring-slate-200"
            }`}
          >
            {savedSignatureUrl
              ? "Ready"
              : previewDisplayUrl
                ? "Draft"
                : "Empty"}
          </span>
        </div>

        <p className="mt-1 text-[12.5px] text-slate-500">
          Preview of how your digital signature will appear on submitted
          documents.
        </p>

        <div className="mt-5 flex flex-1 flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFF] p-5">
          <div className="flex h-36 items-center justify-center rounded-lg border border-slate-200/75 bg-white p-4">
            {previewDisplayUrl ? (
              <Image
                src={previewDisplayUrl}
                alt="Digital signature preview"
                width={400}
                height={140}
                unoptimized
                className="h-auto max-h-full w-auto max-w-full object-contain"
              />
            ) : (
              <span className="text-[12.5px] text-slate-400">
                No signature captured yet
              </span>
            )}
          </div>

          <div className="mt-4 border-t border-slate-200/80 pt-3">
            <p className="text-[13px] font-semibold text-slate-800">
              {REQUESTOR_USER_NAME}
            </p>
            <p className="text-[11.5px] text-slate-500">
              Requestor • Approval Document Portal
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
