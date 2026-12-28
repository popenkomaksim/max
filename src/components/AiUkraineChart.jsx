import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { RISK_GROUPS, riskOf } from '../data/aiUkraineCopy.js'
import { RISK_FILL } from './aiUkraineRisk.js'

const X_DOMAIN = [0.05, 0.7]
const Y_DOMAIN = [8000, 41000]
const X_TICKS = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]
const Y_TICKS = [10000, 20000, 30000, 40000]
const MARGIN = { top: 28, right: 16, bottom: 66, left: 48 }
const MIN_RADIUS = 4
// The paper's two top gradients start at a mean score of 0.5.
const RISK_FROM = 0.5
// No dots sit just above the average line around this score.
const AVERAGE_LABEL_AT = 0.265
const LABEL_HEIGHT = 13
const ARROW = 'text-[13px] font-semibold'
// Half the width kept free for the pay arrows in the middle of the plot.
const PAY_ARROW_HALF = 70
// How far from a dot's edge the pointer still counts as being on it.
const HIT_SLOP = 16

// Area, not radius, carries the number of vacancies. Below ~90 vacancies the
// dot stays at the smallest size that can still be seen and hit.
const radius = (vacancies) => Math.max(MIN_RADIUS, 0.42 * Math.sqrt(vacancies))

const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

let measureContext
function textWidth(text) {
  measureContext ??= document.createElement('canvas').getContext('2d')
  measureContext.font = '500 11px Inter, system-ui, sans-serif'
  return measureContext.measureText(text).width + 2
}

// Tries a few positions around each dot, highest risk and then biggest dots
// first, and leaves out a label that fits nowhere. The tooltip and the table still name those dots.
function placeLabels(points, width, height, reserved) {
  const taken = [...reserved, ...points.map(({ x, y, r }) => ({ x: x - r, y: y - r, w: 2 * r, h: 2 * r }))]
  const spotFor = (point) => {
    const { x, y, r, label } = point
    const w = textWidth(label)
    const h = LABEL_HEIGHT
    const gap = r + 3
    const spots = [
      [x + gap, y - h / 2],
      [x - gap - w, y - h / 2],
      [x - w / 2, y - gap - h],
      [x - w / 2, y + gap],
      [x + r * 0.7 + 2, y - r * 0.7 - h],
      [x + r * 0.7 + 2, y + r * 0.7],
      [x - r * 0.7 - 2 - w, y - r * 0.7 - h],
      [x - r * 0.7 - 2 - w, y + r * 0.7],
    ]
    for (const [left, top] of spots) {
      const box = { x: left, y: top, w, h }
      const inside =
        left >= MARGIN.left + 2 && left + w <= width - 2 && top >= 2 && top + h <= height - MARGIN.bottom - 2
      if (inside && !taken.some((other) => overlaps(box, other))) {
        taken.push(box)
        return { labelX: left, labelY: top + h - 3 }
      }
    }
    return null
  }
  const rank = (point) => RISK_GROUPS.indexOf(riskOf(point))
  const spots = new Map([...points].sort((a, b) => rank(a) - rank(b)).map((point) => [point, spotFor(point)]))
  // The drawing order stays: small dots on top of big ones.
  return points.map((point) => ({ ...point, ...spots.get(point) }))
}

export default function AiUkraineChart({ data, lang, copy, average, matches, formatNumber }) {
  const frameRef = useRef(null)
  const [width, setWidth] = useState(0)
  const [activeKey, setActiveKey] = useState(null)

  useLayoutEffect(() => {
    const frame = frameRef.current
    // Measured right away, so the dots are there on the first paint.
    const measure = () => setWidth(frame.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  const height = width < 640 ? 520 : 640
  const xScale = (value) =>
    MARGIN.left + ((value - X_DOMAIN[0]) / (X_DOMAIN[1] - X_DOMAIN[0])) * (width - MARGIN.left - MARGIN.right)
  const yScale = (value) =>
    height - MARGIN.bottom - ((value - Y_DOMAIN[0]) / (Y_DOMAIN[1] - Y_DOMAIN[0])) * (height - MARGIN.top - MARGIN.bottom)
  const middle = (MARGIN.left + width - MARGIN.right) / 2
  // Phones have the y-axis title on the first line, so the arrow goes below it.
  const payTop = width < 640 ? 32 : 14
  const averageLabel = `${width < 640 ? copy.averageShort : copy.average}: ${formatNumber(average)}`

  const points = useMemo(() => {
    if (!width) return []
    const averageWidth = textWidth(averageLabel)
    const reserved = [
      { x: xScale(AVERAGE_LABEL_AT) - averageWidth / 2, y: yScale(average) - 17, w: averageWidth, h: 18 },
      { x: 0, y: 0, w: textWidth(copy.yAxis) + 8, h: 18 },
      { x: middle - PAY_ARROW_HALF, y: payTop - 14, w: 2 * PAY_ARROW_HALF, h: 18 },
      { x: middle - PAY_ARROW_HALF, y: height - MARGIN.bottom - 20, w: 2 * PAY_ARROW_HALF, h: 18 },
    ]
    const raw = data.map((row) => ({
      ...row,
      label: row[lang],
      x: xScale(row.score),
      y: yScale(row.wage),
      r: radius(row.vacancies),
    }))
    return placeLabels(raw, width, height, reserved)
    // The scales depend only on width and height.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, lang, width, height, average, averageLabel])

  const active = points.find((point) => point.uk === activeKey)

  function handlePointer(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const px = event.clientX - box.left
    const py = event.clientY - box.top
    let best = null
    let bestDistance = Infinity
    for (const point of points) {
      const distance = Math.hypot(point.x - px, point.y - py)
      // Smaller dots sit on top of bigger ones, so the nearest centre wins.
      if (distance <= point.r + HIT_SLOP && distance < bestDistance) {
        best = point
        bestDistance = distance
      }
    }
    setActiveKey(best?.uk ?? null)
  }

  function handleKey(event) {
    if (event.key === 'Escape') return setActiveKey(null)
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const order = [...points].sort((a, b) => a.score - b.score || a.wage - b.wage)
    const index = order.findIndex((point) => point.uk === activeKey)
    const next = index === -1 ? (step === 1 ? 0 : order.length - 1) : (index + step + order.length) % order.length
    setActiveKey(order[next].uk)
  }

  const tooltipWidth = 208

  return (
    <div
      ref={frameRef}
      tabIndex={0}
      role="group"
      aria-label={copy.chartLabel}
      onKeyDown={handleKey}
      onBlur={() => setActiveKey(null)}
      className="relative rounded-md"
      style={{ height }}
    >
      {width > 0 && (
        <svg
          width={width}
          height={height}
          aria-hidden="true"
          onPointerMove={handlePointer}
          onPointerDown={handlePointer}
          onPointerLeave={(event) => event.pointerType === 'mouse' && setActiveKey(null)}
          className="block select-none text-[11px]"
        >
          <rect
            x={xScale(RISK_FROM)}
            y={MARGIN.top - 8}
            width={xScale(X_DOMAIN[1]) - xScale(RISK_FROM)}
            height={height - MARGIN.bottom - MARGIN.top + 8}
            className="fill-red-50 dark:fill-red-950/40"
          />
          <text
            x={(xScale(RISK_FROM) + xScale(X_DOMAIN[1])) / 2}
            y={MARGIN.top + 34}
            textAnchor="middle"
            className={`${ARROW} fill-red-700 dark:fill-red-400`}
          >
            {copy.riskZone}
          </text>
          {Y_TICKS.map((tick) => (
            <g key={tick}>
              <line
                x1={MARGIN.left}
                x2={width - MARGIN.right}
                y1={yScale(tick)}
                y2={yScale(tick)}
                className="stroke-slate-100 dark:stroke-slate-800"
              />
              <text
                x={MARGIN.left - 8}
                y={yScale(tick) + 4}
                textAnchor="end"
                className="fill-slate-500 tabular-nums dark:fill-slate-400"
              >
                {formatNumber(tick)}
              </text>
            </g>
          ))}
          <line
            x1={MARGIN.left}
            x2={width - MARGIN.right}
            y1={height - MARGIN.bottom}
            y2={height - MARGIN.bottom}
            className="stroke-slate-300 dark:stroke-slate-600"
          />
          {X_TICKS.map((tick) => (
            <text
              key={tick}
              x={xScale(tick)}
              y={height - MARGIN.bottom + 16}
              textAnchor="middle"
              className="fill-slate-500 tabular-nums dark:fill-slate-400"
            >
              {formatNumber(tick)}
            </text>
          ))}
          <text x={0} y={12} className="fill-slate-500 dark:fill-slate-400">
            {copy.yAxis}
          </text>
          <text x={middle} y={height - 6} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400">
            {copy.xAxis}
          </text>
          <text x={MARGIN.left} y={height - 26} className={`${ARROW} fill-emerald-700 dark:fill-emerald-400`}>
            ← {copy.arrows.safe}
          </text>
          <text
            x={width - MARGIN.right}
            y={height - 26}
            textAnchor="end"
            className={`${ARROW} fill-red-700 dark:fill-red-400`}
          >
            {copy.arrows.exposed} →
          </text>
          <text x={middle} y={payTop} textAnchor="middle" className={`${ARROW} fill-slate-900 dark:fill-white`}>
            ↑ {copy.arrows.high}
          </text>
          <text
            x={middle}
            y={height - MARGIN.bottom - 7}
            textAnchor="middle"
            className={`${ARROW} fill-slate-900 dark:fill-white`}
          >
            ↓ {copy.arrows.low}
          </text>

          <line
            x1={MARGIN.left}
            x2={width - MARGIN.right}
            y1={yScale(average)}
            y2={yScale(average)}
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="stroke-slate-400 dark:stroke-slate-500"
          />

          {points.map((point) => {
            const dimmed = matches ? !matches.has(point.uk) : active && active !== point
            return (
              <circle
                key={point.uk}
                cx={point.x}
                cy={point.y}
                r={point.r}
                strokeWidth="2"
                className={`${RISK_FILL[riskOf(point)]} stroke-white transition-opacity dark:stroke-slate-900 ${
                  dimmed ? (matches ? 'opacity-20' : 'opacity-50') : 'opacity-90'
                }`}
              />
            )
          })}
          {active && (
            <circle
              cx={active.x}
              cy={active.y}
              r={active.r + 3}
              fill="none"
              strokeWidth="2"
              className="stroke-slate-900 dark:stroke-white"
            />
          )}
          {points.map(
            (point) =>
              point.labelX !== undefined && (
                <text
                  key={point.uk}
                  x={point.labelX}
                  y={point.labelY}
                  strokeWidth="3"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  className={`fill-slate-700 stroke-white font-medium transition-opacity dark:fill-slate-200 dark:stroke-slate-900 ${
                    matches && !matches.has(point.uk) ? 'opacity-20' : ''
                  }`}
                >
                  {point.label}
                </text>
              ),
          )}
          <text
            x={xScale(AVERAGE_LABEL_AT)}
            y={yScale(average) - 6}
            textAnchor="middle"
            strokeWidth="3"
            strokeLinejoin="round"
            paintOrder="stroke"
            className="fill-slate-500 stroke-white dark:fill-slate-400 dark:stroke-slate-900"
          >
            {averageLabel}
          </text>
        </svg>
      )}
      <div aria-live="polite">
        {active && (
          <div
            className="pointer-events-none absolute z-10 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-slate-700 dark:bg-slate-800"
            style={{
              width: tooltipWidth,
              left: Math.min(Math.max(active.x - tooltipWidth / 2, 0), width - tooltipWidth),
              ...(active.y > height / 2
                ? { bottom: height - active.y + active.r + 10 }
                : { top: active.y + active.r + 10 }),
            }}
          >
            <p className="font-medium text-slate-900 dark:text-white">{active.label}</p>
            <p className="flex items-center gap-1.5">
              <svg width="8" height="8" aria-hidden="true">
                <circle cx="4" cy="4" r="4" className={RISK_FILL[riskOf(active)]} />
              </svg>
              {copy.risk[riskOf(active)].name}
            </p>
            <dl className="mt-1 grid grid-cols-[1fr_auto] gap-x-3 text-slate-500 dark:text-slate-400">
              {[
                [copy.columns.wage, `${formatNumber(active.wage)} ${copy.currency}`],
                [copy.columns.score, formatNumber(active.score)],
                [copy.columns.vacancies, formatNumber(active.vacancies)],
              ].map(([term, value]) => (
                <div key={term} className="contents">
                  <dt>{term}</dt>
                  <dd className="text-right font-medium tabular-nums text-slate-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  )
}
