// Copy for the AI-and-vacancy-wages post. The rows live in aiUkraine.json:
// wages and vacancy counts come from the State Employment Service file for
// January–October 2026, `score` from ILO Working Paper 140, and `kp` / `isco`
// are the occupation codes that link the two (matched by hand).
export const PUBLISHED = '2026-12-26'

// "Усього" row of the same file: every vacancy, not only the ones shown.
export const TOTAL = { vacancies: 46107, wage: 16271 }

const WAGES_URL = 'https://data.gov.ua/dataset/26c3a454-2937-4d51-a757-6c02397a38c5'
const AVERAGE_WAGE_URL = 'https://www.rbc.ua/rus/news/serednya-zarplata-ukrayini-zhovtni-zrosla-1796054752.html'
const ILO_URL = 'https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html'

export const COPY = {
  uk: {
    eyebrow: 'Дослідження',
    title: 'Застосовність ШІ та зарплати у вакансіях України',
    intro: (n) => [
      `${n} професія з бази Державної служби зайнятості. Що правіше точка, то більше завдань професії потенційно може виконувати генеративний ШІ. Що вище, то більшу зарплату пропонують роботодавці.`,
      'Індекс порівнює професії між собою. Він не показує, яку частку роботи виконає ШІ, і не передбачає, хто втратить роботу.',
    ],
    search: 'Знайти професію',
    found: (n) => `Знайдено: ${n}`,
    size: 'Вакансій:',
    sizeMin: 'до 90',
    chartLabel: 'Точкова діаграма: індекс застосовності ШІ та середня зарплата у вакансіях. Стрілками можна переходити між професіями. Ті самі дані є в таблиці нижче.',
    xAxis: 'Індекс застосовності ШІ',
    yAxis: 'Середня зарплата у вакансіях, грн',
    arrows: { safe: 'Поки безпечно', exposed: 'ШІ може багато', high: 'Висока зарплата', low: 'Низька зарплата' },
    average: 'Середня в усіх вакансіях',
    averageShort: 'Середня',
    currency: 'грн',
    hint: 'Підписано не всі точки: наведіть курсор або торкніться, щоб побачити деталі. «Поки безпечно» означає лише низький індекс, а не гарантію збереження роботи.',
    findingsTitle: 'Що видно',
    findings: ({ high, total, highVacancies, shownVacancies }) => [
      `Найвищий індекс мають офісні професії: оператор набору, діловод, інспектор з кадрів, секретар. Зарплати в них здебільшого нижчі за середню.`,
      `Високий індекс не означає низької зарплати: програмісту пропонують 24 627 грн, головному бухгалтеру 22 927 грн.`,
      `Найбільше пропонують за фізичну роботу з низьким індексом: прохіднику 38 771 грн, бетоняру 35 210 грн.`,
      `Індекс 0,4 і вище мають ${high} із ${total} показаних професій. На них припадає ${highVacancies} із ${shownVacancies} вакансій.`,
    ],
    limitsTitle: 'Обмеження',
    limits: [
      'Це зарплати, які пропонують у вакансіях служби зайнятості, а не ті, що люди отримують. Середня в цих вакансіях 16 271 грн, а за даними Держстату середня зарплата в жовтні 2026 року була 33 502 грн.',
      'ІТ тут майже не представлене: вакансій інженера-програміста лише 25.',
      'Професії відібрано вручну: впізнавані, з 20 і більше вакансіями. Це не репрезентативна вибірка, тож робити з неї висновок про зв’язок зарплати та ШІ не можна.',
      'Індекс міжнародний. Він не враховує війни, браку кадрів і рівня цифровізації в Україні.',
      'Українські коди професій зіставлено з міжнародними вручну, без офіційної таблиці відповідності.',
    ],
    tableTitle: (n) => `Таблиця: усі професії (${n})`,
    columns: { name: 'Професія', score: 'Індекс ШІ', wage: 'Зарплата', vacancies: 'Вакансій', kp: 'Код КП', isco: 'ISCO-08' },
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
    intro: (n) => [
      `${n} occupations from the State Employment Service vacancy database. The further right a dot is, the more of the occupation's tasks generative AI could potentially perform. The higher it is, the more employers offer.`,
      'The index compares occupations with each other. It does not show what share of a job AI will do, or predict who will lose work.',
    ],
    search: 'Find an occupation',
    found: (n) => `Found: ${n}`,
    size: 'Vacancies:',
    sizeMin: 'under 90',
    chartLabel: 'Scatter plot of the AI applicability index against the average advertised wage. Use the arrow keys to move between occupations. The same data is in the table below.',
    xAxis: 'AI applicability index',
    yAxis: 'Average advertised monthly wage, UAH',
    arrows: { safe: 'Safe for now', exposed: 'AI can do a lot', high: 'High pay', low: 'Low pay' },
    average: 'Average, all vacancies',
    averageShort: 'Average',
    currency: 'UAH',
    hint: 'Not every dot is labelled: hover or tap to see the details. “Safe for now” only means a low index, not a guarantee of keeping the job.',
    findingsTitle: 'What stands out',
    findings: ({ high, total, highVacancies, shownVacancies }) => [
      'Office occupations have the highest index: typist, office clerk, HR clerk, secretary. Most of them are offered less than the average.',
      'A high index does not mean low pay: software developers are offered UAH 24,627 and chief accountants UAH 22,927.',
      'The highest offers are for physical work with a low index: UAH 38,771 for tunnellers and UAH 35,210 for concrete workers.',
      `${high} of the ${total} occupations shown have an index of 0.4 or more. They account for ${highVacancies} of ${shownVacancies} vacancies.`,
    ],
    limitsTitle: 'Limitations',
    limits: [
      'These are wages offered in State Employment Service vacancies, not wages people earn. The average here is UAH 16,271, while the State Statistics Service put the average wage at UAH 33,502 in October 2026.',
      'IT is barely represented: there are only 25 software developer vacancies.',
      'The occupations were picked by hand: familiar ones with 20 or more vacancies. The sample is not representative, so it cannot support a conclusion about how pay and AI are related.',
      'The index is international. It does not account for the war, labour shortages or the level of digitalisation in Ukraine.',
      'Ukrainian occupation codes were matched to international ones by hand, without an official correspondence table.',
    ],
    tableTitle: (n) => `Table: all occupations (${n})`,
    columns: { name: 'Occupation', score: 'AI index', wage: 'Wage', vacancies: 'Vacancies', kp: 'KP code', isco: 'ISCO-08' },
    sourcesTitle: 'Sources',
    sources: [
      { label: 'State Employment Service of Ukraine, advertised wages by occupation, January–October 2026 (CC BY)', url: WAGES_URL },
      { label: 'International Labour Organization, Working Paper 140, 2025: index of occupational exposure to generative AI', url: ILO_URL },
      { label: 'RBC-Ukraine, citing the State Statistics Service: average wage in October 2026 (in Ukrainian)', url: AVERAGE_WAGE_URL },
    ],
  },
}
