"use client";

import * as React from "react";
import type { ApprovalSliceItem } from "../data/dashboardData";

export interface ApprovalStatusChartProps {
  segments: ApprovalSliceItem[];
  legendItems: ApprovalSliceItem[];
}

const CHART_CENTER_X = 140;
const CHART_CENTER_Y = 110;
const RING_RADIUS = 58;
const RING_STROKE_WIDTH = 30;
const LABEL_RADIUS = 93;
const START_ANGLE_DEG = -95;

export function ApprovalStatusChart({
  segments,
  legendItems,
}: ApprovalStatusChartProps) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const circumference = 2 * Math.PI * RING_RADIUS;

  const totalCount = React.useMemo(
    () => legendItems.reduce((sum, item) => sum + item.count, 0),
    [legendItems]
  );

  const activeItem = React.useMemo(
    () => legendItems.find((item) => item.id === hoveredId) ?? null,
    [legendItems, hoveredId]
  );

  const computedSegments = React.useMemo(() => {
    return segments.reduce<
      Array<
        ApprovalSliceItem & {
          dashLength: number;
          dashOffset: number;
          labelX: number;
          labelY: number;
          endPercent: number;
        }
      >
    >((acc, segment) => {
      const startPercent = acc.length > 0 ? acc[acc.length - 1].endPercent : 0;
      const endPercent = startPercent + segment.percentage;

      const dashLength = Number(
        ((segment.percentage / 100) * circumference).toFixed(2)
      );
      const dashOffset = Number(
        (-(startPercent / 100) * circumference).toFixed(2)
      );

      const midPercent = startPercent + segment.percentage / 2;
      const midAngleRad =
        ((START_ANGLE_DEG + (midPercent / 100) * 360) * Math.PI) / 180;

      const labelX = Number(
        (CHART_CENTER_X + LABEL_RADIUS * Math.cos(midAngleRad)).toFixed(2)
      );
      const labelY = Number(
        (CHART_CENTER_Y + LABEL_RADIUS * Math.sin(midAngleRad)).toFixed(2)
      );

      acc.push({
        ...segment,
        dashLength,
        dashOffset,
        labelX,
        labelY,
        endPercent,
      });
      return acc;
    }, []);
  }, [segments, circumference]);

  return (
    <section
      aria-label="Approval status overview"
      className="flex h-full flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-bold text-slate-900">
            Approval Status Overview
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#505358]">
            Distribution of your submitted documents by current status
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col items-center justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex w-full max-w-[275px] items-center justify-center sm:flex-1">
          <svg
            viewBox="0 0 280 220"
            role="img"
            aria-label="Approval status distribution donut chart"
            className="h-auto w-full max-w-[265px]"
          >
            <g
              transform={`rotate(${START_ANGLE_DEG} ${CHART_CENTER_X} ${CHART_CENTER_Y})`}
            >
              {computedSegments.map((segment) => {
                const isActive = hoveredId === segment.id;
                const isDimmed = hoveredId !== null && !isActive;

                return (
                  <circle
                    key={segment.id}
                    cx={CHART_CENTER_X}
                    cy={CHART_CENTER_Y}
                    r={RING_RADIUS}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth={isActive ? RING_STROKE_WIDTH + 3 : RING_STROKE_WIDTH}
                    strokeDasharray={`${segment.dashLength} ${Number(circumference.toFixed(2))}`}
                    strokeDashoffset={segment.dashOffset}
                    opacity={isDimmed ? 0.35 : 1}
                    aria-label={`${segment.label}: ${segment.count} (${segment.percentage}%)`}
                    onMouseEnter={() => setHoveredId(segment.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="cursor-pointer transition-all duration-150"
                  />
                );
              })}
            </g>

            <text
              x={CHART_CENTER_X}
              y={CHART_CENTER_Y - 5}
              fill="#0F172A"
              fontSize="24"
              fontWeight="700"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {activeItem ? activeItem.count : totalCount}
            </text>
            <text
              x={CHART_CENTER_X}
              y={CHART_CENTER_Y + 17}
              fill="#505358"
              fontSize="10.5"
              fontWeight="500"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {activeItem ? activeItem.label : "Total Docs"}
            </text>

            {computedSegments.map((segment) => (
              <text
                key={`${segment.id}-label`}
                x={segment.labelX}
                y={segment.labelY}
                fill={segment.color}
                fontSize="12"
                fontWeight="600"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {segment.percentage}%
              </text>
            ))}
          </svg>
        </div>

        <div className="w-full rounded-xl border border-slate-200/75 bg-[#F8FAFF] p-4 sm:w-auto sm:min-w-[235px]">
          <ul className="space-y-3">
            {legendItems.map((item) => {
              const isHighlighted = hoveredId === item.id;

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`cursor-pointer rounded-lg px-2 py-1.5 transition-all ${
                    isHighlighted
                      ? "bg-white shadow-2xs ring-1 ring-slate-200"
                      : hoveredId !== null
                        ? "opacity-60"
                        : "hover:bg-white/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[12.5px]">
                    <span className="flex items-center gap-2.5 text-[#505358]">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium">{item.label}</span>
                    </span>

                    <span className="flex items-center gap-2.5 tabular-nums">
                      <span className="font-bold text-slate-900">
                        {item.count}
                      </span>
                      <span className="w-8 text-right text-[#505358]">
                        {item.percentage}%
                      </span>
                    </span>
                  </div>

                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/75">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
