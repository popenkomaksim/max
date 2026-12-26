// Content for the APP-06 proposals post. Lives in JS rather than JSON because
// every proposal carries the SVG markup of its "today" and "proposed" symbols.
//
// Page and table references are to APP-06 Edition E Version 2 (October 2025);
// `p.` is the number printed on the page, not the PDF page index.
//
// Symbols are drawn in a 200×200 viewBox with the friendly land equipment frame
// at cx=100 cy=100 r=60. Existing icons are redrawn by eye from the standard;
// proposed ones are sketches, not reference graphics.

export const PUBLISHED = '2026-12-26'

const FILL = 'fill="#80e0ff" stroke="#000" stroke-width="4"'
const text = (x, y, s, size = 26) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" font-family="Arial, Helvetica, sans-serif">${s}</text>`
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linejoin="round"/>`
const dot = (x, y, r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}"/>`
const wheel = (x, y = 136, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000" stroke-width="4"/>`

const EQUIPMENT = `<circle cx="100" cy="100" r="60" ${FILL}/>`
const AIR = `<path d="M45,150 C45,50 85,30 100,30 C115,30 155,50 155,150" ${FILL}/>`
const UNIT = `<rect x="25" y="50" width="150" height="100" ${FILL}/>`

const UAV = '<path d="M62,82 L100,102 L138,82 L138,96 L100,117 L62,96 Z"/>'
const SMALL_UAV = '<path d="M80,54 L100,64 L120,54 L120,62 L100,73 L80,62 Z"/>'
const VEHICLE = line('M74,84 Q100,94 126,84 L126,116 L74,116 Z')
const ROBOTIC = `${line('M100,50 L100,70 M86,68 L100,51 L114,68', 4)}${dot(86, 70)}${dot(100, 72)}${dot(114, 70)}`
const INFANTRY = line('M25,50 L175,150 M25,150 L175,50')
const SENSOR = '<path d="M100,78 Q104,96 122,100 Q104,104 100,122 Q96,104 78,100 Q96,96 100,78 Z"/>'
const wired = (y) => `${line(`M80,${y} L120,${y}`)}<path d="M72,${y} l9,-8 l9,8 l-9,8 Z M110,${y} l9,-8 l9,8 l-9,8 Z"/>`
// Proposed: an arrow driven into a bar, i.e. flies one way and ends at a target.
const ONE_WAY = `${line('M100,42 L100,62')}<path d="M91,58 L109,58 L100,70 Z"/>${line('M84,73 L116,73')}`

const route = (extra = '') =>
  `${text(100, 78, 'MSR 3')}${line('M12,116 C50,98 78,122 108,110 S160,102 188,112')}${extra}`

// `verdict`: `new` needs new graphics, `rule` only a change to guidance or
// tables, `ext` extends a building block that already exists.
export const PROPOSALS = [
  {
    id: 'ugv',
    verdict: 'new',
    before: EQUIPMENT + VEHICLE + ROBOTIC,
    after: `${EQUIPMENT}${line('M72,90 L128,90 L128,108 L72,108 Z')}${line('M100,90 L100,72 M86,88 L100,71 L114,88')}${dot(86, 88)}${dot(114, 88)}${line('M78,116 L122,116 A7,7 0 0 1 122,130 L78,130 A7,7 0 0 1 78,116 Z')}`,
    uk: {
      title: 'Наземний роботизований комплекс',
      field: 'Міноборони звітує про 31 398 логістичних та евакуаційних місій НРК за жовтень 2026-го проти 7 511 у січні.',
      today: 'Є модифікатор Robotic (101 і 109), який додають до знака машини. Окремої сутності НРК у наборі 15 немає, хоча безпілотні засоби в повітрі, на воді й під водою свої знаки мають.',
      change: 'Додати до Land Equipment головну піктограму «Uncrewed Ground Vehicle». Призначення (вантаж, евакуація, розмінування, озброєння) показувати наявними спільними модифікаторами сектора 1.',
      ref: 'Табл. 1-3, 1-4, 3-11, A-26',
    },
    en: {
      title: 'Uncrewed ground vehicle',
      field: 'The Ministry of Defence reports 31,398 logistics and evacuation UGV missions in October 2026, up from 7,511 in January.',
      today: 'There is a Robotic modifier (101 and 109) to put on a vehicle symbol. Symbol set 15 has no UGV entity, although uncrewed air, surface and underwater vehicles each have one.',
      change: 'Add an “Uncrewed Ground Vehicle” main icon to Land Equipment. Show its role (cargo, evacuation, mine clearing, armed) with the common sector 1 modifiers that already exist.',
      ref: 'Tables 1-3, 1-4, 3-11, A-26',
    },
  },
  {
    id: 'one-way',
    verdict: 'new',
    before: AIR + UAV + text(100, 142, 'EXP', 24),
    after: AIR + UAV + ONE_WAY,
    uk: {
      title: 'Ударний БПЛА одноразового застосування',
      field: 'FPV-дрони, баражуючі боєприпаси та далекобійні ударні БПЛА летять в один бік, а розвідувальний борт повертається. Для оператора на карті це різні загрози.',
      today: 'БПЛА (110300) можна доповнити модифікаторами Attack (106) або Expendable (112). Жоден із них не каже, що сам апарат є боєприпасом. Слів loitering і FPV у тексті немає.',
      change: 'Додати в набір 01 модифікатор сектора 1 «One-Way Attack», який охопить і FPV, і баражуючі боєприпаси, і далекобійні дрони. Дальність показувати наявними модифікаторами 114–117.',
      ref: 'Табл. 1-3, 1-4, 2-2, A-12',
    },
    en: {
      title: 'One-way attack uncrewed aircraft',
      field: 'FPV drones, loitering munitions and long-range attack drones fly one way; a reconnaissance aircraft comes back. To an operator reading the map these are different threats.',
      today: 'The UAV icon (110300) can take Attack (106) or Expendable (112). Neither says the aircraft is itself the munition. The words loitering and FPV do not appear in the text.',
      change: 'Add a “One-Way Attack” sector 1 modifier to symbol set 01, covering FPV drones, loitering munitions and long-range drones. Show range with the existing modifiers 114–117.',
      ref: 'Tables 1-3, 1-4, 2-2, A-12',
    },
  },
  {
    id: 'fibre',
    verdict: 'ext',
    before: AIR + UAV + wired(60),
    after: AIR + UAV + ONE_WAY + wired(134),
    uk: {
      title: 'Керування через оптоволокно',
      field: 'Такі дрони не глушаться засобами РЕБ. За даними Міноборони, у 2026-му замовлення на оптоволоконні FPV зросли у 3,3 раза.',
      today: 'Модифікатор Wired (176) уже є, але лише в секторі 1. Там він займає місце, потрібне для типу апарата, тож «ударний і на дроті» одним знаком не показати.',
      change: 'Продублювати Wired у секторі 2 спільних модифікаторів і пояснити в примітці, що він означає канал керування, стійкий до глушіння. Нова графіка не потрібна.',
      ref: 'Табл. 1-3, 1-4, A-53, A-54',
    },
    en: {
      title: 'Fibre-optic control link',
      field: 'These drones are immune to jamming. The Ministry of Defence says orders for fibre-optic FPV drones rose 3.3 times in 2026.',
      today: 'A Wired modifier (176) exists, but only in sector 1. There it takes the slot needed for the aircraft type, so “attack, on a wire” cannot be shown in one symbol.',
      change: 'Repeat Wired among the common sector 2 modifiers, with a remark that it means a control link that cannot be jammed. No new graphic is needed.',
      ref: 'Tables 1-3, 1-4, A-53, A-54',
    },
  },
  {
    id: 'cuas',
    verdict: 'new',
    before: `${UNIT}${line('M25,150 C45,112 155,112 175,150')}${SMALL_UAV}`,
    after: `${UNIT}${line('M25,150 C45,112 155,112 175,150')}${SMALL_UAV}<path d="M89,84 L111,54" stroke="#80e0ff" stroke-width="10"/>${line('M89,84 L111,54', 4)}`,
    uk: {
      title: 'Протидія БПЛА',
      field: 'Боротьба з дронами стала окремою спроможністю: за даними Міноборони, у 2026-му замовлення на дрони-перехоплювачі зросли приблизно вп’ятеро.',
      today: 'Позначення C-UAS немає. Якщо поставити модифікатор UAV (100) на знак ППО, він читається як «оснащений дронами», а не «проти дронів».',
      change: 'Додати спільний модифікатор сектора 1 «Counter-UAS» для підрозділів і техніки: перекреслений знак БПЛА.',
      ref: 'Табл. 1-3, 3-2, A-53',
    },
    en: {
      title: 'Counter-UAS',
      field: 'Fighting drones has become a capability of its own: the Ministry of Defence says interceptor drone orders rose about fivefold in 2026.',
      today: 'There is no C-UAS marking. Put the UAV modifier (100) on an air defence symbol and it reads as “equipped with drones”, not “against drones”.',
      change: 'Add a common sector 1 modifier “Counter-UAS” for units and equipment: the UAV icon struck through.',
      ref: 'Tables 1-3, 3-2, A-53',
    },
  },
  {
    id: 'light-mobility',
    verdict: 'new',
    before: UNIT + INFANTRY + wheel(84) + wheel(100) + wheel(116),
    after: `${UNIT}${INFANTRY}${wheel(82)}${wheel(118)}${line('M82,136 L96,125 L110,125 L118,136 M110,125 L107,117 L114,115')}`,
    uk: {
      title: 'Мотоцикли, квадроцикли, багі',
      field: 'У квітні 2025-го ISW оцінював, що Росія готується системно використовувати мотоцикли в наступі. Свіжішої оцінки за 2026-й я не знайшов.',
      today: 'Для велосипедів модифікатор є (101), для мотоциклів немає. Високу прохідність (106) мають і вантажівки, тож неброньовану групу на мотоциклах від них не відрізнити.',
      change: 'Додати два спільні модифікатори сектора 2: «Motorcycle» та «Light All-Terrain Vehicle» для квадроциклів і багі. На ескізі показано мотоцикл.',
      ref: 'Табл. 1-4, A-54',
    },
    en: {
      title: 'Motorcycles, ATVs and buggies',
      field: 'In April 2025 ISW assessed that Russia was preparing to use motorcycles systematically in the offensive. I found no comparable assessment for 2026.',
      today: 'Bicycles have a modifier (101); motorcycles do not. High mobility (106) also covers trucks, so an unarmoured motorcycle group looks the same as they do.',
      change: 'Add two common sector 2 modifiers: “Motorcycle” and “Light All-Terrain Vehicle” for ATVs and buggies. The sketch shows the motorcycle.',
      ref: 'Tables 1-4, A-54',
    },
  },
  {
    id: 'route',
    verdict: 'new',
    before: route(),
    after: route(line('M12,134 C50,116 78,140 108,128 S160,120 188,130', 2) + line('M22,110 l8,19 M44,106 l8,18 M66,109 l8,20 M88,112 l8,19 M110,109 l8,18 M132,105 l8,19 M154,105 l8,19 M174,108 l8,19', 2)),
    uk: {
      title: 'Маршрут під антидроновим захистом',
      field: 'З квітня 2025-го, за даними Міноборони, на прифронтових дорогах встановлено понад 2 200 км антидронового захисту.',
      today: 'Є основні й запасні шляхи постачання (330300, 330400) та зона обмеження польотів БПЛА (171200). Фізичного укриття дороги стандарт не передбачає.',
      change: 'Додати до маршрутів лінійний варіант «Covered from Air Observation and Attack»: заштрихована смуга вздовж захищеної ділянки.',
      ref: 'Табл. 8-21, A-32',
    },
    en: {
      title: 'Route with anti-drone cover',
      field: 'The Ministry of Defence says more than 2,200 km of anti-drone protection has gone up along frontline roads since April 2025.',
      today: 'There are main and alternate supply routes (330300, 330400) and an uncrewed aircraft restricted zone (171200). Physical cover over a road is not provided for.',
      change: 'Add a line variant to routes, “Covered from Air Observation and Attack”: a hatched band along the protected stretch.',
      ref: 'Tables 8-21, A-32',
    },
  },
  {
    id: 'glide-bomb',
    verdict: 'new',
    before: AIR + text(100, 110, 'BOMB', 27),
    after: `${AIR}${text(100, 110, 'BOMB', 27)}<path d="M66,68 L96,54 L104,54 L134,68 L104,64 L96,64 Z"/>`,
    uk: {
      title: 'Керована авіабомба з крилом',
      field: 'За зведеннями Генштабу, які зібрала Oko Hora, у серпні 2026-го Росія застосувала 8 766 таких бомб.',
      today: 'Для ракет є п’ять класів, від балістичних до гіперзвукових. Для бомби один знак BOMB (130100), без поділу на вільнопадну й плануючу.',
      change: 'Додати в набір 01 модифікатор сектора 1 «Glide» до знака Bomb. Дальність знову показувати наявними модифікаторами.',
      ref: 'Табл. 2-2, A-11, A-12, A-15',
    },
    en: {
      title: 'Glide bomb',
      field: 'General Staff figures compiled by Oko Hora put Russian use at 8,766 such bombs in August 2026.',
      today: 'Missiles have five classes, from ballistic to hypersonic. Bombs have one icon, BOMB (130100), with no split between free-fall and gliding.',
      change: 'Add a “Glide” sector 1 modifier to symbol set 01 for use with Bomb. Again, show range with existing modifiers.',
      ref: 'Tables 2-2, A-11, A-12, A-15',
    },
  },
  {
    id: 'sensor',
    verdict: 'new',
    before: EQUIPMENT + SENSOR,
    after: EQUIPMENT + SENSOR + text(100, 70, 'EO', 24),
    uk: {
      title: 'Тип сенсора: камера, тепловізор, акустика',
      field: 'Камера, тепловізор і акустичний датчик бачать різне й на різній відстані. Відкритих даних про масштаб їх застосування я для цієї сторінки не зібрав.',
      today: 'Є Sensor (220100), Sensor Emplaced (220200) і Radar (220300). Модифікатор «Combat Camera» стосується підрозділів відеозйомки, а не спостереження.',
      change: 'Додати в набір 15 модифікатори сектора 1 для типу сенсора: EO, IR, AC (акустичний), SEI (сейсмічний).',
      ref: 'Табл. 3-11, 3-12, A-26, A-27',
    },
    en: {
      title: 'Sensor type: camera, thermal, acoustic',
      field: 'A camera, a thermal imager and an acoustic sensor detect different things at different ranges. I did not gather open data on how widely each is used.',
      today: 'There is Sensor (220100), Sensor Emplaced (220200) and Radar (220300). The “Combat Camera” modifier is about imagery units, not surveillance.',
      change: 'Add sector 1 modifiers to symbol set 15 for sensor type: EO, IR, AC (acoustic), SEI (seismic).',
      ref: 'Tables 3-11, 3-12, A-26, A-27',
    },
  },
  {
    id: 'quantity',
    verdict: 'rule',
    before: AIR + UAV,
    after: AIR + UAV + text(100, 22, '24', 24),
    uk: {
      title: 'Кількість для групи дронів',
      field: 'Коли в повітрі десятки однотипних апаратів, окремі знаки зливаються в пляму.',
      today: 'Поле C (Quantity) дозволене для наборів 10, 11, 15, 25, 27 і 60. Повітряного набору 01 серед них немає.',
      change: 'Дозволити поле C для набору 01. Це правка одного рядка таблиці, без нових знаків.',
      ref: 'Табл. 1-5, с. 32',
    },
    en: {
      title: 'Quantity for a group of drones',
      field: 'With dozens of identical aircraft in the air, separate symbols merge into a blot.',
      today: 'Field C (Quantity) is allowed for symbol sets 10, 11, 15, 25, 27 and 60. The air set, 01, is not among them.',
      change: 'Allow field C for symbol set 01. This edits one table row and adds no symbols.',
      ref: 'Table 1-5, p. 32',
    },
  },
]

export const SOURCES = [
  { uk: 'APP-06(E)(2), NATO Joint Military Symbology, жовтень 2025', en: 'APP-06(E)(2), NATO Joint Military Symbology, October 2025', url: 'https://nso.nato.int/nso/' },
  { uk: 'Міноборони: місії НРК у жовтні 2026', en: 'Ministry of Defence: UGV missions, October 2026', url: 'https://mod.gov.ua/en/news/ukraine-ugv-missions-october-2026' },
  { uk: 'Міноборони: 2 200 км антидронового захисту', en: 'Ministry of Defence: 2,200 km of anti-drone protection', url: 'https://mod.gov.ua/en/news/anti-drone-nets-ukraine-frontline-roads-2200-km' },
  { uk: 'Frontline Compass: контракти на дрони у 2026', en: 'Frontline Compass: drone contracts in 2026', url: 'https://thefrontlinecompass.com/news/ukraine-drone-contracts-double-2026-interceptors/' },
  { uk: 'Kyiv Independent: оцінка ISW щодо мотоциклів, квітень 2025', en: 'Kyiv Independent: ISW on motorcycles, April 2025', url: 'https://kyivindependent.com/russia-training-to-integrate-motorcycles-into-summer-offensive-in-ukraine-isw-says/' },
  { uk: 'MiGFlug: керовані авіабомби у серпні 2026 (бачив лише у видачі пошуку)', en: 'MiGFlug: glide bombs in August 2026 (seen only in search results)', url: 'https://migflug.com/afterburner/umpk-glide-bombs-russia-august-2026-record/' },
  { uk: 'Наказ № 272: положення про Управління стандартизації, кодифікації та каталогізації', en: 'Order No. 272: statute of the Standardization, Codification and Cataloguing Directorate (in Ukrainian)', url: 'https://lexinform.com.ua/militarylex/nakaz-272-vid-10-08-2020-pro-zatverdzhennya-polozhennya-pro-upravlinnya-standartyzatsiyi-kodyfikatsiyi-ta-katalogizatsiyi/' },
  { uk: 'JATEC: про центр (бачив лише у видачі пошуку)', en: 'JATEC: about the centre (seen only in search results)', url: 'https://www.jatec.nato.int/?p=124' },
]

// Annex B, Part Two, filled in for the first proposal. English in both
// languages, since that is what the panel would read.
export const DRAFT = [
  ['NSCP title', 'Add Uncrewed Ground Vehicle (UGV) main icon to Land Equipment.'],
  ['1. Statement of the problem', 'APP-06(E)(2) provides entities for uncrewed aircraft (01-110300), uncrewed surface vehicles (30-120700) and uncrewed underwater vehicles (35-110400). Symbol Set 15 has no equivalent for ground vehicles. A UGV can only be shown as a crewed vehicle with the Robotic common modifier, which uses a modifier position needed for its role and prevents systems from filtering or counting UGVs by entity code.'],
  ['2. Proposed solution', 'Add one Entity Type, “Uncrewed Ground Vehicle”, with a main icon, to Table 3-11 and Table A-26. SIDC to be allocated by the JSP. Role is shown with existing common sector 1 modifiers; control mode with existing sector 2 modifiers 110 (Autonomous Control) and 111 (Remotely Piloted).'],
  ['3. Alternative solutions', 'Guidance only: state in section 3.4 that Vehicle (Generic) 140100 with common modifier 101 or 109 is the agreed representation of a UGV. No new graphic, but the modifier position remains occupied.'],
  ['4. Submitted graphics files', 'SVG main icon drawn within the bounding octagon. [to be prepared]'],
  ['5. Impact on interoperability', 'Additive. No existing SIDC changes meaning. Systems that have not implemented the change will not recognise the new code. [fallback behaviour to be confirmed with implementers]'],
  ['6. Impact on related documents', 'MIL-STD-2525: harmonisation to be coordinated. [comparison with the current edition to be completed]'],
  ['7. Proposed implementation dates', '[to be agreed with sponsor]'],
  ['9. References', 'APP-06(E)(2), Tables 1-3, 1-4, 3-11, A-26, A-53, A-54.'],
]

export const COPY = {
  uk: {
    eyebrow: 'Умовні знаки',
    title: 'Чого бракує в APP-06: пропозиції з досвіду російсько-української війни',
    intro: [
      'APP-06 визначає, як військові НАТО малюють на карті підрозділи, техніку й події. Я перечитав чинну редакцію E, версія 2 (жовтень 2025), і звірив її з тим, що сьогодні масово працює на фронті: НРК, дронами, керованими бомбами, мотоциклами, сенсорами, антидроновим захистом доріг.',
      'Вийшло дев’ять пропозицій. Сім потребують нової графіки, одна розширює наявний модифікатор, ще одна змінює лише правило. Далі йде шлях, яким таку пропозицію можна подати, і чернетка першої з них.',
    ],
    before: 'Зараз',
    after: 'Пропозиція',
    verdicts: { new: 'Новий знак', ext: 'Розширення', rule: 'Зміна правила' },
    labels: { field: 'На фронті', today: 'У стандарті', change: 'Що змінити' },
    sketch: 'Знаки перемальовано на око зі стандарту, запропоновані є ескізами. Коди SIDC для нових знаків призначає профільна панель НАТО, тому тут їх немає.',
    coveredTitle: 'Що міняти не треба',
    covered: [
      'Ракети. Балістичні, крилаті, протибалістичні, гіперзвукові та ракети-перехоплювачі мають свої модифікатори в наборі 02.',
      'Морські безпілотники. Надводний (30-120700) і підводний (35-110400) апарати вже є.',
      'Дрони-перехоплювачі. Складаються з БПЛА (110300) і модифікатора Interceptor (05). Варто лише додати приклад.',
      'Хибні цілі. Є ознака Feint/Dummy для підрозділів і техніки та знак Decoy (130200) для повітря.',
      'РЕБ і глушіння. Модифікатори Jamming, Electromagnetic Warfare та Electromagnetic Attack додали або оновили саме в цій редакції.',
    ],
    processTitle: 'Як ініціювати зміни',
    processIntro: 'Стандарт змінюють через NSCP (NATO Symbology Change Proposal). Форма є в додатку B, а в передмові сказано звертатися по допомогу до кустодіана APP-06.',
    steps: [
      ['Почати з однієї пропозиції', 'Найсильніша перша заявка про НРК: прогалина очевидна, бо для повітря, поверхні води й глибини знаки є. Окремо можна подати зміну поля Quantity, вона найдешевша у впровадженні.'],
      ['Знайти спонсора', 'У формі є контакти спонсора й позначка про його перевірку, тож приватна особа, найімовірніше, сама не подасть. Природний адресат в Україні: Управління стандартизації, кодифікації та каталогізації Міноборони. За положенням 2020 року воно встановлює порядок розгляду пропозицій і представляє Україну в Комітеті НАТО зі стандартизації. Перед зверненням варто перевірити його нинішню назву й підпорядкування.'],
      ['Підкріпити досвідом підрозділів', 'Потрібні листи від користувачів: підрозділів безпілотних систем, розробників ситуаційних систем. JATEC у Бидгощі, спільний центр НАТО й України, збирає саме такі уроки війни.'],
      ['Залучити співавтора з НАТО', 'Серед 86 пропозицій у цій редакції 58 мають позначку США, 11 Німеччини, 7 Нідерландів, 4 Великої Британії. Жодної української. Чи може партнер подати NSCP напряму, у стандарті не сказано; це перше питання до кустодіана. Якщо ні, подавати має країна-член.'],
      ['Подати й пройти розгляд', 'Joint Symbology Panel (JSP) перевіряє пропозицію, країни голосують, потім рішення ухвалює робоча група IERHWG. За потреби його узгоджують з американською стороною, яка веде MIL-STD-2525.'],
      ['Не чекати нової редакції', 'Схвалені NSCP країни можуть впроваджувати одразу, на власний ризик. Пропозиції з номерами 22-… увійшли до версії, виданої в жовтні 2025-го, тож до друку може минути близько трьох років.'],
    ],
    draftTitle: 'Чернетка NSCP про НРК',
    draftNote: 'Частина друга форми з додатка B. Англійською, бо саме так її читатиме панель. У квадратних дужках те, що ще треба дописати.',
    limitsTitle: 'Обмеження',
    limits: [
      'Це приватний аналіз, а не позиція Міноборони чи НАТО.',
      'Цифри про застосування переважно походять від української сторони й незалежно не перевірені.',
      'Я не порівняв пропозиції з чинним MIL-STD-2525E. Якщо там уже є відповідний знак, краще гармонізувати, ніж вигадувати новий. Це треба зробити до подання.',
      'Відсутність термінів перевірено пошуком по тексту PDF. Написів усередині зображень такий пошук не бачить.',
      'Дрони-носії, засідки дронів і приховані камери окремо не досліджував.',
    ],
    sourcesTitle: 'Джерела',
  },
  en: {
    eyebrow: 'Military symbols',
    title: 'What APP-06 is missing: proposals from the Russo-Ukrainian war',
    intro: [
      'APP-06 defines how NATO forces draw units, equipment and events on a map. I read the current Edition E, Version 2 (October 2025) against what is now in mass use at the front: UGVs, drones, glide bombs, motorcycles, sensors and anti-drone cover over roads.',
      'That gave nine proposals. Seven need new graphics, one extends an existing modifier, and one only changes a rule. After them come the route for submitting such a proposal and a draft of the first one.',
    ],
    before: 'Today',
    after: 'Proposed',
    verdicts: { new: 'New symbol', ext: 'Extension', rule: 'Rule change' },
    labels: { field: 'At the front', today: 'In the standard', change: 'Change' },
    sketch: 'Existing symbols are redrawn by eye from the standard; proposed ones are sketches. NATO’s symbology panel allocates SIDC codes for new symbols, so none are given here.',
    coveredTitle: 'What does not need changing',
    covered: [
      'Missiles. Ballistic, cruise, anti-ballistic, hypersonic and interceptor missiles have modifiers in symbol set 02.',
      'Uncrewed vessels. Surface (30-120700) and underwater (35-110400) vehicles are already there.',
      'Interceptor drones. The UAV icon (110300) plus the Interceptor modifier (05) covers them. An example would be enough.',
      'Decoys. There is a Feint/Dummy indicator for units and equipment, and a Decoy icon (130200) for the air.',
      'Electronic warfare and jamming. Jamming, Electromagnetic Warfare and Electromagnetic Attack modifiers were added or updated in this very edition.',
    ],
    processTitle: 'How to start a change',
    processIntro: 'The standard changes through an NSCP, a NATO Symbology Change Proposal. The form is in Annex B, and the preface says to ask the APP-06 custodian for guidance on completing it.',
    steps: [
      ['Start with one proposal', 'The UGV is the strongest opener: the gap is obvious because air, surface and underwater vehicles have icons. The Quantity field change could go in separately, as the cheapest to implement.'],
      ['Find a sponsor', 'The form asks for sponsor contacts and a sponsor’s vetting, so a private person most likely cannot submit alone. The natural address in Ukraine is the Ministry of Defence’s Standardization, Codification and Cataloguing Directorate. Its 2020 statute has it set the procedure for reviewing proposals and represent Ukraine on the NATO Committee for Standardization. Check its current name and reporting line first.'],
      ['Back it with field experience', 'Gather letters from users: uncrewed systems units and developers of situational awareness systems. JATEC in Bydgoszcz, a joint NATO–Ukraine centre, collects exactly these lessons.'],
      ['Bring in a NATO co-author', 'Of the 86 proposals in this edition, 58 carry a US tag, 11 German, 7 Dutch and 4 British. None are Ukrainian. The standard does not say whether a partner can submit an NSCP directly; that is the first question for the custodian. If not, a member nation has to submit it.'],
      ['Submit and go through review', 'The Joint Symbology Panel (JSP) checks the proposal and nations vote, then the IERHWG working group decides. Where needed it is coordinated with the US side, which maintains MIL-STD-2525.'],
      ['Do not wait for the next edition', 'Nations may implement approved NSCPs at once, at their own risk. Proposals numbered 22-… went into the version issued in October 2025, so print can take about three years.'],
    ],
    draftTitle: 'Draft NSCP for the UGV',
    draftNote: 'Part Two of the Annex B form. Square brackets mark what still has to be written.',
    limitsTitle: 'Limits',
    limits: [
      'This is a private analysis, not a position of the Ministry of Defence or NATO.',
      'Usage figures come mostly from the Ukrainian side and are not independently verified.',
      'I have not compared the proposals with the current MIL-STD-2525E. If it already has a matching symbol, harmonising beats inventing. This must be done before submission.',
      'Missing terms were checked by searching the PDF text, which does not see lettering inside images.',
      'I did not research carrier drones, drone ambushes or hidden cameras separately.',
    ],
    sourcesTitle: 'Sources',
  },
}
