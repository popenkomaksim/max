// Copy for the AI-and-vacancy-wages post. The rows live in aiUkraine.json:
// wages and vacancy counts come from the State Employment Service file for
// January–October 2026, `score` from ILO Working Paper 140, and `kp` / `isco`
// are the occupation codes that link the two (matched by hand). `level` is the
// exposure category from Table A1 of the same paper: 4 to 1 are its gradients,
// 0 is "Minimal Exposure" and -1 is "Not Exposed".
export const PUBLISHED = '2026-12-26'

// "Усього" row of the same file: every vacancy, not only the ones shown.
export const TOTAL = { vacancies: 46107, wage: 16271 }

// Four groups instead of the paper's six levels, highest risk first.
export const RISK_GROUPS = ['high', 'elevated', 'partial', 'low']
export const riskOf = ({ level }) => (level === 4 ? 'high' : level === 3 ? 'elevated' : level > 0 ? 'partial' : 'low')

const WAGES_URL = 'https://data.gov.ua/dataset/26c3a454-2937-4d51-a757-6c02397a38c5'
const AVERAGE_WAGE_URL = 'https://www.rbc.ua/rus/news/serednya-zarplata-ukrayini-zhovtni-zrosla-1796054752.html'
const ILO_URL = 'https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html'

export const COPY = {
  uk: {
    eyebrow: 'Дослідження',
    title: 'Застосовність ШІ та зарплати у вакансіях України',
    intro: (n, risk) => [
      `У зоні ризику від ШІ ${risk} із ${n} показаних професій. Найвищий ризик в оператора набору, інспектора з кадрів і діловода.`,
      `Дані про професії взято з бази Державної служби зайнятості. Що правіше точка, то більше завдань професії потенційно може виконувати генеративний ШІ. Що вище, то більшу зарплату пропонують роботодавці.`,
      'Ризик тут означає, що ШІ потенційно може автоматизувати більшу частину завдань професії. Це не прогноз, хто втратить роботу.',
    ],
    search: 'Знайти професію',
    found: (n) => `Знайдено: ${n}`,
    size: 'Вакансій:',
    sizeMin: 'до 90',
    chartLabel: 'Точкова діаграма: індекс застосовності ШІ та середня зарплата у вакансіях. Стрілками можна переходити між професіями. Ті самі дані є в таблиці нижче.',
    xAxis: 'Індекс застосовності ШІ',
    yAxis: 'Середня зарплата у вакансіях, грн',
    arrows: { safe: 'Поки безпечно', exposed: 'ШІ може багато', high: 'Висока зарплата', low: 'Низька зарплата' },
    riskZone: 'Зона ризику',
    riskTitle: 'Які професії в зоні ризику',
    riskIntro: 'Рівні визначила Міжнародна організація праці за тим, наскільки завдання професії доступні ШІ та наскільки вони різняться між собою. Шість її рівнів тут зведено до чотирьох.',
    riskRow: (score, wage, vacancies) => `індекс ${score} · ${wage} грн · вакансій: ${vacancies}`,
    risk: {
      high: { name: 'Високий ризик', text: 'Більшість завдань мають високий потенціал автоматизації, і завдання мало різняться між собою.' },
      elevated: { name: 'Підвищений ризик', text: 'ШІ доступна значна частина завдань. МОП пише про зростання ризику автоматизації та потребу адаптуватися.' },
      partial: { name: 'Частковий вплив', text: 'Частину завдань ШІ може виконувати, решта й далі потребує людини.' },
      low: { name: 'Низький вплив', text: 'ШІ майже не змінює суті цих професій. Це переважно фізична робота, догляд, медицина та навчання. Повний перелік є в таблиці нижче.' },
    },
    average: 'Середня в усіх вакансіях',
    averageShort: 'Середня',
    currency: 'грн',
    hint: 'Підписано не всі точки: наведіть курсор або торкніться, щоб побачити деталі. «Поки безпечно» означає лише низький індекс, а не гарантію збереження роботи.',
    findingsTitle: 'Що видно',
    findings: ({ atRisk, below, riskVacancies, partialVacancies, shownVacancies }) => [
      `У зоні ризику переважає офісна робота з текстами, документами й цифрами. У ${below} з ${atRisk} цих професій зарплата нижча за середню.`,
      `На зону ризику припадає ${riskVacancies} із ${shownVacancies} показаних вакансій. Набагато більше, ${partialVacancies}, припадає на професії з частковим впливом: водіїв, продавців, бухгалтерів.`,
      `Ризик не означає низької зарплати: програмісту пропонують 24 627 грн, головному бухгалтеру 22 927 грн.`,
      `Найбільше пропонують за фізичну роботу з низьким індексом: прохіднику 38 771 грн, бетоняру 35 210 грн.`,
    ],
    limitsTitle: 'Обмеження',
    limits: [
      'Це зарплати, які пропонують у вакансіях служби зайнятості, а не ті, що люди отримують. Середня в цих вакансіях 16 271 грн, а за даними Держстату середня зарплата в жовтні 2026 року була 33 502 грн.',
      'ІТ тут майже не представлене: вакансій інженера-програміста лише 25.',
      'Професії відібрано вручну: впізнавані, з 20 і більше вакансіями. Це не репрезентативна вибірка, тож робити з неї висновок про зв’язок зарплати та ШІ не можна.',
      'Індекс міжнародний. Він не враховує війни, браку кадрів і рівня цифровізації в Україні.',
      'Українські коди професій зіставлено з міжнародними вручну, без офіційної таблиці відповідності. Від цього залежить рівень ризику: бухгалтера віднесено до фахівців з обліку (3313, частковий вплив), а облікові службовці (4311) мали б високий ризик.',
    ],
    tableTitle: (n) => `Таблиця: усі професії (${n})`,
    columns: { level: 'Ризик', name: 'Професія', score: 'Індекс ШІ', wage: 'Зарплата', vacancies: 'Вакансій', kp: 'Код КП', isco: 'ISCO-08' },
    sourcesTitle: 'Джерела',
    sources: [
      { label: 'Державна служба зайнятості, зарплати у вакансіях за професіями, січень–жовтень 2026 (CC BY)', url: WAGES_URL },
      { label: 'Міжнародна організація праці, Working Paper 140, 2025: індекс впливу генеративного ШІ на професії', url: ILO_URL },
      { label: 'РБК-Україна за даними Держстату: середня зарплата в жовтні 2026 року', url: AVERAGE_WAGE_URL },
    ],
  },
  en: {
    eyebrow: 'Research',
    title: 'AI applicability and advertised wages in Ukraine',
    intro: (n, risk) => [
      `${risk} of the ${n} occupations shown are in the AI risk zone. Typists, HR clerks and office clerks face the highest risk.`,
      `The occupations come from the State Employment Service vacancy database. The further right a dot is, the more of the occupation's tasks generative AI could potentially perform. The higher it is, the more employers offer.`,
      'Risk here means that AI could potentially automate most of the tasks in an occupation. It does not predict who will lose work.',
    ],
    search: 'Find an occupation',
    found: (n) => `Found: ${n}`,
    size: 'Vacancies:',
    sizeMin: 'under 90',
    chartLabel: 'Scatter plot of the AI applicability index against the average advertised wage. Use the arrow keys to move between occupations. The same data is in the table below.',
    xAxis: 'AI applicability index',
    yAxis: 'Average advertised monthly wage, UAH',
    arrows: { safe: 'Safe for now', exposed: 'AI can do a lot', high: 'High pay', low: 'Low pay' },
    riskZone: 'Risk zone',
    riskTitle: 'Which occupations are at risk',
    riskIntro: 'The levels were set by the International Labour Organization, based on how exposed the tasks of an occupation are to AI and how much they differ from each other. Its six levels are reduced to four here.',
    riskRow: (score, wage, vacancies) => `index ${score} · UAH ${wage} · vacancies: ${vacancies}`,
    risk: {
      high: { name: 'High risk', text: 'Most tasks have a high potential for automation, with little variation between tasks.' },
      elevated: { name: 'Elevated risk', text: 'A significant share of tasks is exposed to AI. The ILO describes growing automation risks and a need to adapt.' },
      partial: { name: 'Partial impact', text: 'AI can perform some of the tasks, while the rest still need a person.' },
      low: { name: 'Low impact', text: 'AI hardly changes the nature of these occupations. They are mostly physical work, care, medicine and teaching. The full list is in the table below.' },
    },
    average: 'Average, all vacancies',
    averageShort: 'Average',
    currency: 'UAH',
    hint: 'Not every dot is labelled: hover or tap to see the details. “Safe for now” only means a low index, not a guarantee of keeping the job.',
    findingsTitle: 'What stands out',
    findings: ({ atRisk, below, riskVacancies, partialVacancies, shownVacancies }) => [
      `The risk zone is mostly office work with text, documents and numbers. In ${below} of these ${atRisk} occupations the wage is below average.`,
      `The risk zone accounts for ${riskVacancies} of the ${shownVacancies} vacancies shown. Far more, ${partialVacancies}, are in occupations with partial impact: drivers, sales assistants, bookkeepers.`,
      'Risk does not mean low pay: software developers are offered UAH 24,627 and chief accountants UAH 22,927.',
      'The highest offers are for physical work with a low index: UAH 38,771 for tunnellers and UAH 35,210 for concrete workers.',
    ],
    limitsTitle: 'Limitations',
    limits: [
      'These are wages offered in State Employment Service vacancies, not wages people earn. The average here is UAH 16,271, while the State Statistics Service put the average wage at UAH 33,502 in October 2026.',
      'IT is barely represented: there are only 25 software developer vacancies.',
      'The occupations were picked by hand: familiar ones with 20 or more vacancies. The sample is not representative, so it cannot support a conclusion about how pay and AI are related.',
      'The index is international. It does not account for the war, labour shortages or the level of digitalisation in Ukraine.',
      'Ukrainian occupation codes were matched to international ones by hand, without an official correspondence table. The risk level depends on this: bookkeepers are matched to accounting associate professionals (3313, partial impact), while accounting clerks (4311) would be high risk.',
    ],
    tableTitle: (n) => `Table: all occupations (${n})`,
    columns: { level: 'Risk', name: 'Occupation', score: 'AI index', wage: 'Wage', vacancies: 'Vacancies', kp: 'KP code', isco: 'ISCO-08' },
    sourcesTitle: 'Sources',
    sources: [
      { label: 'State Employment Service of Ukraine, advertised wages by occupation, January–October 2026 (CC BY)', url: WAGES_URL },
      { label: 'International Labour Organization, Working Paper 140, 2025: index of occupational exposure to generative AI', url: ILO_URL },
      { label: 'RBC-Ukraine, citing the State Statistics Service: average wage in October 2026 (in Ukrainian)', url: AVERAGE_WAGE_URL },
    ],
  },
}
