import { useMemo, useState } from 'react'
import AiUkraineChart from '../components/AiUkraineChart.jsx'
import { RISK_FILL } from '../components/aiUkraineRisk.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import rows from '../data/aiUkraine.json'
import { COPY, PUBLISHED, RISK_GROUPS, TOTAL, riskOf } from '../data/aiUkraineCopy.js'

const PROSE = 'mx-auto w-full max-w-[36.375rem]'
const LOCALES = { uk: 'uk-UA', en: 'en-GB' }
const HEADING = 'font-medium text-slate-900 dark:text-white'

const sum = (list) => list.reduce((total, row) => total + row.vacancies, 0)

const GROUPS = Object.fromEntries(
  RISK_GROUPS.map((group) => [group, rows.filter((row) => riskOf(row) === group).sort((a, b) => b.score - a.score)]),
)
const AT_RISK = [...GROUPS.high, ...GROUPS.elevated]

function RiskDot({ group }) {
  return (
    <svg width="10" height="10" aria-hidden="true" className="shrink-0">
      <circle cx="5" cy="5" r="5" className={RISK_FILL[group]} />
    </svg>
  )
}

export default function AiUkraine() {
  const { lang } = useLanguage()
  const copy = COPY[lang]
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: 'score', ascending: false })

  // `always` because Ukrainian otherwise leaves four-digit numbers ungrouped.
  const formatter = useMemo(() => new Intl.NumberFormat(LOCALES[lang], { useGrouping: 'always' }), [lang])
  const formatNumber = (value) => formatter.format(value)

  const needle = query.trim().toLocaleLowerCase(LOCALES[lang])
  const matches = needle
    ? new Set(rows.filter((row) => row[lang].toLocaleLowerCase(LOCALES[lang]).includes(needle)).map((row) => row.uk))
    : null

  const sorted = [...rows].sort((a, b) => {
    const order = sort.key === 'name' ? a[lang].localeCompare(b[lang], LOCALES[lang]) : a[sort.key] - b[sort.key]
    return sort.ascending ? order : -order
  })
  const published = new Date(PUBLISHED).toLocaleDateString(LOCALES[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  const toggleSort = (key) =>
    setSort((current) => ({ key, ascending: current.key === key ? !current.ascending : key === 'name' }))

  return (
    <article className="stagger text-sm font-book leading-5 tracking-tightish text-slate-600 dark:text-slate-300">
      <header className={`${PROSE} flex flex-col gap-1 pb-2`}>
        <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{copy.eyebrow}</p>
        <h1 className={HEADING}>{copy.title}</h1>
        <p className="text-slate-500 dark:text-slate-400">
          <time dateTime={PUBLISHED}>{published}</time>
        </p>
      </header>

      <div className={PROSE}>
        {copy.intro(rows.length, AT_RISK.length).map((paragraph) => (
          <p key={paragraph} className="pt-4">
            {paragraph}
          </p>
        ))}
      </div>

      <section className="pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-4 text-xs">
          <div className="flex items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.search}
              aria-label={copy.search}
              // 16px on phones, or iOS zooms the page on focus.
              className="w-52 rounded-md border border-slate-200 bg-transparent px-2.5 py-1.5 text-base text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:text-white dark:placeholder:text-slate-400 sm:text-xs"
            />
            <span role="status">{matches && copy.found(matches.size)}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <span>{copy.size}</span>
            {[
              [4, copy.sizeMin],
              [0.42 * Math.sqrt(1000), formatNumber(1000)],
              [0.42 * Math.sqrt(4000), formatNumber(4000)],
            ].map(([r, label]) => (
              <span key={label} className="flex items-center gap-1.5">
                <svg width={r * 2} height={r * 2} aria-hidden="true">
                  <circle cx={r} cy={r} r={r} className="fill-slate-400 dark:fill-slate-500" />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 pb-4 text-xs">
          {RISK_GROUPS.map((group) => (
            <li key={group} className="flex items-center gap-1.5">
              <RiskDot group={group} />
              {copy.risk[group].name}: {GROUPS[group].length}
            </li>
          ))}
        </ul>
        <AiUkraineChart
          data={rows}
          lang={lang}
          copy={copy}
          average={TOTAL.wage}
          matches={matches}
          formatNumber={formatNumber}
        />
        <p className="pt-3 text-xs text-slate-500 dark:text-slate-400">{copy.hint}</p>
      </section>

      <div className={`${PROSE} pt-10`}>
        <h2 className={HEADING}>{copy.riskTitle}</h2>
        <p className="pt-3">{copy.riskIntro}</p>
        {RISK_GROUPS.map((group) => (
          <section key={group} className="pt-6">
            <h3 className={`${HEADING} flex items-center gap-2`}>
              <RiskDot group={group} />
              {copy.risk[group].name}: {GROUPS[group].length}
            </h3>
            <p className="pt-1">{copy.risk[group].text}</p>
            {group !== 'low' && (
              <ul className="pt-2">
                {GROUPS[group].map((row) => (
                  <li
                    key={row.uk}
                    className="flex flex-wrap justify-between gap-x-4 border-b border-slate-100 py-1.5 dark:border-slate-800"
                  >
                    <span className="text-slate-900 dark:text-white">{row[lang]}</span>
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">
                      {copy.riskRow(formatNumber(row.score), formatNumber(row.wage), formatNumber(row.vacancies))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <h2 className={`${HEADING} pt-8`}>{copy.findingsTitle}</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 pt-3 marker:text-slate-300 dark:marker:text-slate-600">
          {copy
            .findings({
              atRisk: AT_RISK.length,
              below: AT_RISK.filter((row) => row.wage < TOTAL.wage).length,
              riskVacancies: formatNumber(sum(AT_RISK)),
              partialVacancies: formatNumber(sum(GROUPS.partial)),
              shownVacancies: formatNumber(sum(rows)),
            })
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
        <h2 className={`${HEADING} pt-8`}>{copy.limitsTitle}</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 pt-3 marker:text-slate-300 dark:marker:text-slate-600">
          {copy.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <details className="mx-auto mt-10 max-w-3xl">
        <summary className={`${HEADING} cursor-pointer rounded-sm`}>{copy.tableTitle(rows.length)}</summary>
        <div className="overflow-x-auto pt-3">
          <table className="w-full min-w-[42rem] text-left tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-xs dark:border-slate-700">
                {['name', 'level', 'score', 'wage', 'vacancies'].map((key) => (
                  <th
                    key={key}
                    scope="col"
                    aria-sort={sort.key === key ? (sort.ascending ? 'ascending' : 'descending') : undefined}
                    className={`py-2 pr-4 font-medium ${key === 'name' || key === 'level' ? '' : 'text-right'}`}
                  >
                    <button type="button" onClick={() => toggleSort(key)} className="hover:text-slate-900 dark:hover:text-white">
                      {copy.columns[key]}
                      {key === 'wage' && `, ${copy.currency}`}
                      <span aria-hidden="true" className="inline-block w-3 text-right">
                        {sort.key === key && (sort.ascending ? '↑' : '↓')}
                      </span>
                    </button>
                  </th>
                ))}
                <th scope="col" className="py-2 pr-4 text-right font-medium">{copy.columns.kp}</th>
                <th scope="col" className="py-2 text-right font-medium">{copy.columns.isco}</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <tr key={row.uk} className="border-b border-slate-100 dark:border-slate-800">
                  <th scope="row" className="py-1.5 pr-4 font-normal text-slate-900 dark:text-white">{row[lang]}</th>
                  <td className="whitespace-nowrap py-1.5 pr-4">{copy.risk[riskOf(row)].name}</td>
                  <td className="py-1.5 pr-7 text-right">{formatter.format(row.score)}</td>
                  <td className="py-1.5 pr-7 text-right">{formatNumber(row.wage)}</td>
                  <td className="py-1.5 pr-7 text-right">{formatNumber(row.vacancies)}</td>
                  <td className="py-1.5 pr-4 text-right">{row.kp}</td>
                  <td className="py-1.5 text-right">{row.isco}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className={`${PROSE} pt-10`}>
        <h2 className={HEADING}>{copy.sourcesTitle}</h2>
        <ul className="flex flex-col gap-2 pt-3">
          {copy.sources.map(({ label, url }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-slate-500 dark:decoration-slate-600 dark:hover:decoration-slate-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
