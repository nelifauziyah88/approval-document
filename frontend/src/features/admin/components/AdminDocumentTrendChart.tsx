"use client";

import * as React from "react";
import {
  ADMIN_TREND_RANGES,
  type AdminTrendRangeKey,
} from "../data/dashboardData";

type SeriesKey = "approved" | "pending" | "rejected";

interface SeriesMeta {
  key: SeriesKey;
  label: string;
  color: string;
  gradientId: string;
}

const SERIES_LIST: SeriesMeta[] = [
  {
    key: "approved",
    label: "Approved",
    color: "#003EFF",
    gradientId: "admin-trend-approved",
  },
  {
    key: "pending",
    label: "Pending",
    color: "#F5B700",
    gradientId: "admin-trend-pending",
  },
  {
    key: "rejected",
    label: "Rejected",
    color: "#F16262",
    gradientId: "admin-trend-rejected",
  },
];

const SVG_WIDTH = 620;
const SVG_HEIGHT = 240;
const PAD_LEFT = 36;
const PAD_RIGHT = 18;
const PAD_TOP = 16;
const PAD_BOTTOM = 30;
const MAX_Y = 50;
const Y_TICKS = [0, 10, 20, 30, 40, 50];

export function AdminDocumentTrendChart() {
  const [rangeKey, setRangeKey] = React.useState<AdminTrendRangeKey>("7d");
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [activeSeries, setActiveSeries] = React.useState<SeriesKey | null>(
    null
  );

  const rangeConfig = ADMIN_TREND_RANGES[rangeKey];
  const points = rangeConfig.points;

  const plotWidth = SVG_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const getX = React.useCallback(
    (index: number) => {
      if (points.length <= 1) {
        return PAD_LEFT;
      }
      return PAD_LEFT + (index / (points.length - 1)) * plotWidth;
    },
    [points.length, plotWidth]
  );

  const getY = React.useCallback(
    (value: number) => {
      const clamped = Math.max(0, Math.min(MAX_Y, value));
      return PAD_TOP + plotHeight - (clamped / MAX_Y) * plotHeight;
    },
    [plotHeight]
  );

  const buildPolyline = (key: SeriesKey) =>
    points
      .map((point, index) => `${getX(index).toFixed(1)},${getY(point[key]).toFixed(1)}`)
      .join(" ");

  const buildAreaPath = (key: SeriesKey) => {
    if (points.length === 0) {
      return "";
    }
    const linePart = points
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${getX(index).toFixed(1)} ${getY(point[key]).toFixed(1)}`
      )
      .join(" ");
    const baseY = (PAD_TOP + plotHeight).toFixed(1);
    const firstX = getX(0).toFixed(1);
    const lastX = getX(points.length - 1).toFixed(1);
    return `${linePart} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const hoveredPoint =
    hoveredIndex !== null ? points[hoveredIndex] ?? null : null;

  return (
    <section
      aria-label="Document trend chart"
      className="flex h-full flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-[16px] font-bold text-slate-900">
              Document Trend
            </h2>
            <span className="text-[12px] font-medium text-[#505358]/80">
              ({rangeConfig.subtitle})
            </span>
          </div>
          <p className="mt-0.5 text-[12.5px] text-[#505358]">
            Daily volume of approved, pending, and rejected documents
          </p>
        </div>

        <div className="relative">
          <select
            aria-label="Select document trend range"
            value={rangeKey}
            onChange={(event) => {
              setRangeKey(event.target.value as AdminTrendRangeKey);
              setHoveredIndex(null);
            }}
            className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50/80 py-1.5 pr-8 pl-3 text-[12.5px] font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50/40 focus:border-[#003EFF] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/30"
          >
            {Object.values(ADMIN_TREND_RANGES).map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      <div className="relative mt-4 flex-1">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          role="img"
          aria-label={`Document trend line chart for ${rangeConfig.subtitle}`}
          className="h-auto w-full overflow-visible"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            {SERIES_LIST.map((series) => (
              <linearGradient
                key={series.gradientId}
                id={series.gradientId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={series.color}
                  stopOpacity="0.14"
                />
                <stop
                  offset="100%"
                  stopColor={series.color}
                  stopOpacity="0.01"
                />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal gridlines and Y-axis labels */}
          {Y_TICKS.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={SVG_WIDTH - PAD_RIGHT}
                  y2={y}
                  stroke={tick === 0 ? "#CBD5E1" : "#E2E8F0"}
                  strokeWidth={tick === 0 ? 1 : 0.85}
                />
                <text
                  x={PAD_LEFT - 10}
                  y={y}
                  fill="#64748B"
                  fontSize="11"
                  textAnchor="end"
                  dominantBaseline="central"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Vertical subtle border frame */}
          <line
            x1={PAD_LEFT}
            y1={PAD_TOP}
            x2={PAD_LEFT}
            y2={PAD_TOP + plotHeight}
            stroke="#E2E8F0"
            strokeWidth={0.85}
          />

          {/* Hovered column guide line */}
          {hoveredIndex !== null ? (
            <line
              x1={getX(hoveredIndex)}
              y1={PAD_TOP}
              x2={getX(hoveredIndex)}
              y2={PAD_TOP + plotHeight}
              stroke="#94A3B8"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          ) : null}

          {/* Area fills */}
          {SERIES_LIST.map((series) => {
            const isDimmed =
              activeSeries !== null && activeSeries !== series.key;
            return (
              <path
                key={`${series.key}-area`}
                d={buildAreaPath(series.key)}
                fill={`url(#${series.gradientId})`}
                opacity={isDimmed ? 0.2 : 1}
                className="transition-opacity duration-150"
              />
            );
          })}

          {/* Trend lines */}
          {SERIES_LIST.map((series) => {
            const isDimmed =
              activeSeries !== null && activeSeries !== series.key;
            return (
              <polyline
                key={`${series.key}-line`}
                fill="none"
                stroke={series.color}
                strokeWidth={activeSeries === series.key ? 2.6 : 2}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={buildPolyline(series.key)}
                opacity={isDimmed ? 0.25 : 1}
                className="transition-all duration-150"
              />
            );
          })}

          {/* Data point dots */}
          {SERIES_LIST.map((series) => {
            const isDimmed =
              activeSeries !== null && activeSeries !== series.key;
            return points.map((point, index) => {
              const isPointHovered = hoveredIndex === index;
              return (
                <circle
                  key={`${series.key}-dot-${point.label}`}
                  cx={getX(index)}
                  cy={getY(point[series.key])}
                  r={isPointHovered ? 4.5 : 3}
                  fill={isPointHovered ? "#FFFFFF" : series.color}
                  stroke={series.color}
                  strokeWidth={isPointHovered ? 2.2 : 1.2}
                  opacity={isDimmed ? 0.25 : 1}
                  className="transition-all duration-150"
                />
              );
            });
          })}

          {/* X-axis labels */}
          {points.map((point, index) => (
            <text
              key={`x-${point.label}`}
              x={getX(index)}
              y={SVG_HEIGHT - 8}
              fill={hoveredIndex === index ? "#0F172A" : "#64748B"}
              fontSize="11"
              fontWeight={hoveredIndex === index ? 600 : 400}
              textAnchor="middle"
            >
              {point.label}
            </text>
          ))}

          {/* Interactive hit targets per date column */}
          {points.map((point, index) => {
            const step =
              points.length > 1 ? plotWidth / (points.length - 1) : plotWidth;
            const x = getX(index);
            const rectX = Math.max(PAD_LEFT, x - step / 2);
            const rectWidth =
              index === 0 || index === points.length - 1 ? step / 2 : step;
            return (
              <rect
                key={`hit-${point.label}`}
                x={rectX}
                y={PAD_TOP}
                width={rectWidth}
                height={plotHeight}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
              />
            );
          })}
        </svg>

        {hoveredPoint && hoveredIndex !== null ? (
          <div
            className="pointer-events-none absolute top-2 z-10 w-44 rounded-lg border border-slate-200 bg-white/95 p-2.5 text-[11.5px] shadow-md backdrop-blur"
            style={{
              left:
                hoveredIndex >= points.length - 2
                  ? "auto"
                  : `${Math.min(72, Math.max(6, (hoveredIndex / Math.max(1, points.length - 1)) * 78))}%`,
              right: hoveredIndex >= points.length - 2 ? "12px" : "auto",
            }}
          >
            <p className="mb-1.5 font-semibold text-slate-900">
              {hoveredPoint.label}
            </p>
            <div className="space-y-1">
              {SERIES_LIST.map((series) => (
                <div
                  key={`tip-${series.key}`}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-1.5 text-[#505358]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: series.color }}
                    />
                    {series.label}
                  </span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {hoveredPoint[series.key]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-5 border-t border-slate-100 pt-3">
        {SERIES_LIST.map((series) => {
          const isHighlighted = activeSeries === series.key;
          return (
            <button
              key={`legend-${series.key}`}
              type="button"
              onMouseEnter={() => setActiveSeries(series.key)}
              onMouseLeave={() => setActiveSeries(null)}
              onClick={() =>
                setActiveSeries((prev) =>
                  prev === series.key ? null : series.key
                )
              }
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-[12px] font-medium transition-all ${
                isHighlighted
                  ? "bg-slate-100 text-slate-900"
                  : activeSeries !== null
                    ? "text-[#505358]/50"
                    : "text-[#505358] hover:bg-slate-50"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: series.color }}
              />
              <span>{series.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
