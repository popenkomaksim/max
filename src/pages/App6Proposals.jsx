import { useLanguage } from '../context/LanguageContext.jsx'
import { COPY, DRAFT, NSO_DB, PROPOSALS, PUBLISHED, SOURCES } from '../data/app6Proposals.js'

const PROSE = 'mx-auto w-full max-w-[36.375rem]'
const LOCALES = { uk: 'uk-UA', en: 'en-GB' }
const HEADING = 'font-medium text-slate-900 dark:text-white'
const LINK =
  'underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-slate-500 dark:decoration-slate-600 dark:hover:decoration-slate-300'
const LIST = 'flex list-disc flex-col gap-2 pl-5 pt-3 marker:text-slate-300 dark:marker:text-slate-600'

// The swatch stays light in both themes: symbol colours and black linework are
// fixed by the standard, and would vanish on the dark ground.
function Symbol({ markup, label, title }) {
  return (
    <figure className="flex min-w-0 flex-1 flex-col items-center px-2 pb-2 pt-1">
      {/* Markup comes from the static drawings in app6Proposals.js. */}
      <svg
        viewBox="0 0 200 165"
        role="img"
        aria-label={`${label}: ${title}`}
        className="w-full max-w-[11rem]"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <figcaption className="text-xs text-slate-600">{label}</figcaption>
    </figure>
  )
}

function Proposal({ item, num, lang, copy }) {
  const { title, ref, ...body } = item[lang]
  return (
    <article id={item.id} className="flex min-w-0 flex-col overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
      <div className="flex divide-x divide-slate-200 border-b border-slate-200 bg-slate-50 dark:border-slate-700">
        <Symbol markup={item.before} label={copy.before} title={title} />
        <Symbol markup={item.after} label={copy.after} title={title} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h2 className={HEADING}>
            {num}. {title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{copy.verdicts[item.verdict]}</p>
        </div>
        <dl className="flex flex-col gap-2">
          {Object.entries(copy.labels).map(([key, label]) => (
            <div key={key}>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
              <dd className={key === 'change' ? 'text-slate-900 dark:text-white' : ''}>{body[key]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-auto text-xs text-slate-500 dark:text-slate-400">{ref}</p>
      </div>
    </article>
  )
}

export default function App6Proposals() {
  const { lang } = useLanguage()
  const copy = COPY[lang]
  const published = new Date(PUBLISHED).toLocaleDateString(LOCALES[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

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
        {copy.intro.map((paragraph) => (
          <p key={paragraph} className="pt-4">
            {paragraph}
          </p>
        ))}
        <p className="pt-4">
          <a href={NSO_DB} target="_blank" rel="noreferrer" className={LINK}>
            {copy.standardLink}
          </a>
        </p>
      </div>

      <section className="pt-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROPOSALS.map((item, index) => (
            <Proposal key={item.id} item={item} num={index + 1} lang={lang} copy={copy} />
          ))}
        </div>
        <p className="max-w-prose pt-3 text-xs text-slate-500 dark:text-slate-400">{copy.sketch}</p>
      </section>

      <div className={`${PROSE} pt-10`}>
        <h2 className={HEADING}>{copy.coveredTitle}</h2>
        <ul className={LIST}>
          {copy.covered.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className={`${HEADING} pt-10`}>{copy.compareTitle}</h2>
        {copy.compare.map((paragraph) => (
          <p key={paragraph} className="pt-3">
            {paragraph}
          </p>
        ))}

        <h2 className={`${HEADING} pt-10`}>{copy.processTitle}</h2>
        <p className="pt-3">{copy.processIntro}</p>
        <ol className="flex list-decimal flex-col gap-4 pl-5 pt-4 marker:text-slate-500 dark:marker:text-slate-400">
          {copy.steps.map(([title, body]) => (
            <li key={title}>
              <h3 className={HEADING}>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>

        <details className="pt-10">
          <summary className={`${HEADING} cursor-pointer rounded-sm`}>{copy.draftTitle}</summary>
          <p className="pt-3">{copy.draftNote}</p>
          <dl lang="en" className="mt-4 flex flex-col gap-3 rounded-md border border-slate-200 p-4 dark:border-slate-700">
            {DRAFT.map(([term, body]) => (
              <div key={term}>
                <dt className={HEADING}>{term}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </details>

        <h2 className={`${HEADING} pt-10`}>{copy.limitsTitle}</h2>
        <ul className={LIST}>
          {copy.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className={`${HEADING} pt-10`}>{copy.sourcesTitle}</h2>
        <ul className="flex flex-col gap-2 pt-3">
          {SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className={LINK}
              >
                {source[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
