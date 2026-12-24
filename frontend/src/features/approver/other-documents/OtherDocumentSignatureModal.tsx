"use client";

import * as React from "react";

export interface OtherDocumentSignatureModalProps {
  isOpen: boolean;
  approverName: string;
  onClose: () => void;
  onApplySignature: (dataUrl: string) => void;
}

const PEN_COLORS = [
  { id: "navy", label: "Navy", value: "#0F1F4D" },
  { id: "black", label: "Black", value: "#0F172A" },
  { id: "blue", label: "Blue", value: "#003EFF" },
];

function exportTrimmedSignature(canvas: HTMLCanvasElement): string {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return canvas.toDataURL("image/png");
  }

  const { width, height } = canvas;
  const imageData = ctx.getImageData(0, 0, width, height);
  const { data } = imageData;

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let hasInk = false;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 10) {
        hasInk = true;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (!hasInk) {
    return canvas.toDataURL("image/png");
  }

  const padding = 14;
  const cropX = Math.max(0, minX - padding);
  const cropY = Math.max(0, minY - padding);
  const cropW = Math.min(width - cropX, maxX - minX + padding * 2);
  const cropH = Math.min(height - cropY, maxY - minY + padding * 2);

  const trimmedCanvas = window.document.createElement("canvas");
  trimmedCanvas.width = Math.max(1, cropW);
  trimmedCanvas.height = Math.max(1, cropH);

  const trimmedCtx = trimmedCanvas.getContext("2d");
  if (!trimmedCtx) {
    return canvas.toDataURL("image/png");
  }

  trimmedCtx.drawImage(
    canvas,
    cropX,
    cropY,
    cropW,
    cropH,
    0,
    0,
    cropW,
    cropH
  );

  return trimmedCanvas.toDataURL("image/png");
}

function SignaturePadDialog({
  approverName,
  onClose,
  onApplySignature,
}: {
  approverName: string;
  onClose: () => void;
  onApplySignature: (dataUrl: string) => void;
}) {
  const [penColor, setPenColor] = React.useState<string>(PEN_COLORS[0].value);
  const [hasDrawn, setHasDrawn] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const canvasRef = React.useRef<HTMLCanvasElement>(null);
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
      const previousData = hasDrawnRef.current
        ? canvas.toDataURL("image/png")
        : null;

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 2.6;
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
  }, [penColor]);

  React.useEffect(() => {
    syncCanvasResolution();
    window.addEventListener("resize", syncCanvasResolution);
    return () => {
      window.removeEventListener("resize", syncCanvasResolution);
    };
  }, [syncCanvasResolution]);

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
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);

    isDrawingRef.current = true;
    setErrorMessage(null);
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

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
    hasDrawnRef.current = false;
    setHasDrawn(false);
    setErrorMessage(null);
  };

  const handleApply = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDrawnRef.current) {
      setErrorMessage("Please draw your signature on the pad before applying.");
      return;
    }

    const dataUrl = exportTrimmedSignature(canvas);
    onApplySignature(dataUrl);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="other-doc-sign-pad-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-[#DEE2E6] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F4] px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FF] text-[#003EFF] ring-1 ring-[#003EFF]/15">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </div>
            <div>
              <h3
                id="other-doc-sign-pad-title"
                className="text-[16px] font-bold tracking-tight text-slate-900"
              >
                Create Digital Signature
              </h3>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[#505358]">
                Draw your signature below, then drag and drop it onto the exact
                position in the document.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close signature pad"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-3.5 px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-medium text-[#505358]">
                Ink Color:
              </span>
              <div className="flex items-center gap-1.5">
                {PEN_COLORS.map((color) => {
                  const isActive = penColor === color.value;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setPenColor(color.value)}
                      className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] font-medium transition-colors ${
                        isActive
                          ? "border-[#003EFF] bg-[#EFF4FF] text-[#003EFF]"
                          : "border-[#DEE2E6] bg-white text-[#505358] hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: color.value }}
                      />
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-[#D0D7DE] bg-white px-2.5 text-[11.5px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
              <span>Clear Pad</span>
            </button>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-dashed border-[#94A3B8] bg-[#FAFBFD]">
            {!hasDrawn ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-[13px] font-medium text-slate-400">
                  Draw your signature here
                </p>
                <p className="mt-0.5 text-[11.5px] text-slate-300">
                  Signed by {approverName}
                </p>
              </div>
            ) : null}

            <div className="pointer-events-none absolute right-8 bottom-9 left-8 border-b border-slate-200" />

            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="block h-[220px] w-full cursor-crosshair touch-none"
            />
          </div>

          {errorMessage ? (
            <p role="alert" className="text-[12px] font-medium text-red-600">
              {errorMessage}
            </p>
          ) : (
            <p className="text-[12px] text-[#505358]">
              After applying, you can drag and resize your signature freely on
              any page of the document.
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#EEF1F4] bg-[#FAFBFD] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#003EFF] px-4.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>Apply Signature</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function OtherDocumentSignatureModal({
  isOpen,
  approverName,
  onClose,
  onApplySignature,
}: OtherDocumentSignatureModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <SignaturePadDialog
      approverName={approverName}
      onClose={onClose}
      onApplySignature={onApplySignature}
    />
  );
}
