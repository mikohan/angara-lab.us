import PageAnimate from "@/components/PageAnimation"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Закрытая Россия: зима мобилизации и пустых заправок",
  description:
    "Августовский прогноз о «закрытии страны» против реальности ноября: скрытая мобилизация, дефицит топлива, ограничения на выезд и прогноз на зиму 2026–2027.",
}

const img = (id: string, w = 2070) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

const keyNumbers = [
  {
    value: "≈300 000",
    label: "человек — план «тихой» мобилизации на 2026 год",
    source: "оценка украинской разведки",
  },
  {
    value: "20–30 тыс.",
    label: "контрактников в месяц набирает армия",
    source: "оценки последних месяцев",
  },
  {
    value: "700 000+",
    label: "безвозвратных потерь по верхним оценкам",
    source: "независимые оценки",
  },
  {
    value: "≈ ½",
    label: "россиян считают, что самое трудное ещё впереди",
    source: "Левада-Центр",
  },
]

const claimVsReality = [
  {
    topic: "Границы",
    claim: "Полное закрытие страны на зиму",
    reality:
      "Границы открыты для большинства граждан. Мужчинам призывного возраста выехать всё сложнее: электронный реестр и автоматический запрет на выезд после повестки.",
    verdict: "Преувеличено",
  },
  {
    topic: "Мобилизация",
    claim: "Тотальная мобилизация",
    reality:
      "Кремль называет слухи «чушью». Работает скрытый набор: региональные квоты, давление через работодателей, крупные выплаты за контракт.",
    verdict: "Частично",
  },
  {
    topic: "Топливо",
    claim: "Проблемы с бензином",
    reality:
      "Дефицит подтверждён: удары по НПЗ, лимиты продаж в регионах, очереди, импорт и топливо худшего качества.",
    verdict: "Подтвердилось",
  },
  {
    topic: "Информация",
    claim: "Изоляция в советском стиле",
    reality:
      "Контроль усиливается постепенно: независимые голоса вытесняют, повестка строится вокруг внешней угрозы.",
    verdict: "Постепенно",
  },
]

const verdictStyle: Record<string, string> = {
  Преувеличено:
    "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  Частично:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  Подтвердилось:
    "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  Постепенно:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
}

const forecast = [
  {
    title: "Людские ресурсы",
    level: "Высокая",
    text: "Скрытое давление и активный контрактный набор вместо громкого указа. Основная нагрузка — на регионы, а не на Москву и Петербург. Сотни тысяч человек за 12–18 месяцев — реалистичный сценарий при нынешних потерях. Формальная тотальная мобилизация возможна, но вероятна только при резком ухудшении на фронте.",
  },
  {
    title: "Ограничения внутри страны",
    level: "Высокая",
    text: "Правила выезда и учёта для военнообязанных мужчин будут ужесточаться. Инструменты — выборочное применение и бюрократические барьеры. Полное закрытие границ маловероятно. Информационный контроль сохранится.",
  },
  {
    title: "Экономика и топливо",
    level: "Высокая",
    text: "Дефицит и рост цен продолжатся всю зиму, особенно если удары по НПЗ не прекратятся, а ремонт будет затягиваться. Терпение людей, особенно в регионах, это испытает сильнее, чем показывают опросы.",
  },
  {
    title: "Политические риски",
    level: "Низкая",
    text: "В ближайшей перспективе позиции Путина устойчивы. Долгие высокие потери, заметная экономическая боль и отсутствие «победы» копят напряжение среди элит и общества. Режим выбирает управляемое истощение вместо рискованного усиления принуждения.",
  },
  {
    title: "Ход войны",
    level: "Высокая",
    text: "Россия продолжит изматывающие наступления и удары по энергетике Украины. Украина продолжит удары вглубь России. Решающего прорыва пока не видно ни у одной стороны. Зима будет тяжёлой для обоих народов.",
  },
]

const levelStyle: Record<string, string> = {
  Высокая: "bg-btn-color text-primary-foreground",
  Низкая: "bg-slate-500 text-white",
}

function SectionTitle({
  n,
  children,
}: {
  n: number
  children: React.ReactNode
}) {
  return (
    <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold text-slate-900 dark:text-white">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-btn-color text-sm text-primary-foreground">
        {n}
      </span>
      {children}
    </h2>
  )
}

function Photo({
  id,
  alt,
  caption,
}: {
  id: string
  alt: string
  caption: string
}) {
  return (
    <figure className="my-12">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-xl">
        <Image src={img(id, 1600)} alt={alt} fill className="object-cover" />
      </div>
      <figcaption className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {caption}
      </figcaption>
    </figure>
  )
}

const p = "mb-6 text-lg text-slate-700 dark:text-slate-300"

export default function ClosedRussiaWinter2026() {
  return (
    <PageAnimate>
      <div className="container mx-auto mb-32 max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="mt-20">
          {/* Title */}
          <header className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold tracking-widest text-btn-color uppercase">
              Аналитика · Ноябрь 2026
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-display-sm dark:text-white">
              Закрытая Россия: зима мобилизации и пустых заправок
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Августовский прогноз о «закрытии страны» против реальности ноября:
              что происходит на самом деле и чего ждать этой зимой
            </p>
            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-btn-color" />
          </header>

          {/* Hero image */}
          <div className="relative mb-16 aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={img("1547448415-e9f5b28e570d")}
              alt="Спасская башня и собор Василия Блаженного зимой"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <p className="absolute right-6 bottom-6 left-6 text-sm font-medium text-white opacity-90">
              Мобилизация, топливо и ограничения на выезд: зима 2026–2027
            </p>
          </div>

          {/* Intro */}
          <p className={p}>
            В начале августа 2026 года по сети разошлись прогнозы: Россия
            готовит «полное закрытие страны» на зиму и тотальную мобилизацию.
            Источником были украинские каналы, дальше тезис подхватили Quora и
            Threads. Причины назывались разные: усиление военных действий,
            контроль над обществом на фоне падающих рейтингов, проблемы с
            топливом, рост цен и дрейф к советской изоляции. Картина выходила
            мрачная: свободный выезд закрыт, информация ограничена, население
            заперто, чтобы никто не уклонился от призыва.
          </p>
          <p className={p}>
            Прошло почти четыре месяца, наступила зима. Реальность оказалась
            сложнее полного локдауна, а давление, о котором говорили в августе,
            — настоящее и продолжает расти.
          </p>

          {/* Key numbers */}
          <div className="my-12 grid gap-4 sm:grid-cols-2">
            {keyNumbers.map((k) => (
              <div
                key={k.value}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <p className="text-4xl font-bold tracking-tight text-btn-color">
                  {k.value}
                </p>
                <p className="mt-2 text-slate-700 dark:text-slate-200">
                  {k.label}
                </p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {k.source}
                </p>
              </div>
            ))}
          </div>

          {/* Section 1 */}
          <section className="mb-16">
            <SectionTitle n={1}>Прогноз против реальности</SectionTitle>
            <p className={p}>
              Тотального закрытия страны не произошло. Границы для большинства
              граждан работают, но практические барьеры заметно выросли.
              Электронный воинский учёт, автоматический запрет на выезд после
              повестки (даже неврученной), выросшие штрафы и новые инструменты
              давления делают выезд для мужчин призывного возраста всё сложнее.
            </p>
            <p className={p}>
              Главные способы набора людей сейчас — региональные квоты, давление
              через работодателей и крупные выплаты за контракт. Формальную
              общенациональную мобилизацию по модели 2022 года Путин и Кремль не
              раз называли «чушью» и вражеской информационной операцией —
              особенно перед выборами в Госдуму в сентябре 2026-го.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
              {claimVsReality.map((row, i) => (
                <div
                  key={row.topic}
                  className={`grid gap-4 p-6 sm:grid-cols-[160px_1fr] ${
                    i % 2
                      ? "bg-slate-50 dark:bg-slate-800/50"
                      : "bg-white dark:bg-slate-800"
                  }`}
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {row.topic}
                    </p>
                    <span
                      className={`mt-2 inline-flex h-6 items-center rounded-full px-2 text-sm font-medium ${verdictStyle[row.verdict]}`}
                    >
                      {row.verdict}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Прогноз: {row.claim}
                    </p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">
                      {row.reality}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Photo
            id="1655722725332-9925c96dd627"
            alt="Паспорт с отметками о пересечении границ"
            caption="Выехать формально можно, но для военнообязанных мужчин барьеров всё больше"
          />

          {/* Section 2 */}
          <section className="mb-16">
            <SectionTitle n={2}>Мобилизация без объявления</SectionTitle>
            <p className={p}>
              Украинская разведка и официальные лица, включая президента
              Владимира Зеленского, постоянно предупреждают о планах
              «периферийной», «тихой» или скрытой мобилизации — порядка 300
              тысяч человек в 2026 году и, возможно, столько же в 2027-м. Упор —
              на регионы подальше от крупных городов, чтобы снизить политические
              издержки.
            </p>
            <p className={p}>
              Западные СМИ и независимые аналитики фиксируют подготовку:
              закрытые лазейки 2022 года, электронные системы учёта, учения,
              подготовку Росгвардии, вербовку заключённых. Контрактный набор
              держится на уровне примерно 20–30 тысяч человек в месяц. В
              коротком горизонте этого хватает, чтобы покрывать потери, но по
              ряду оценок это ниже внутренних планов. Верхние оценки
              безвозвратных потерь России превышают 700 тысяч убитых, а
              ежемесячные потери по-прежнему исчисляются десятками тысяч.
            </p>
            <blockquote className="my-8 border-l-4 border-btn-color pl-6 text-xl font-medium text-slate-900 dark:text-white">
              Россия не запечатала себя как крепость. Она шаг за шагом сокращает
              свободу передвижения и доступ к информации для огромной части
              мужчин, сохраняя видимость добровольной службы.
            </blockquote>
          </section>

          {/* Section 3 */}
          <section className="mb-16">
            <SectionTitle n={3}>Топливо: теперь это факт</SectionTitle>
            <p className={p}>
              Дефицит топлива перестал быть слухом — его видно в цифрах.
              Украинские дальние беспилотники раз за разом бьют по НПЗ и снижают
              мощности переработки. В конце ноября оптовые продажи бензина резко
              упали, а продажи дизеля, по некоторым данным, обвалились примерно
              на две трети за неделю. Объёмы переработки местами опускались до
              минимумов за несколько десятилетий.
            </p>

            {/* Diesel chart */}
            <div className="my-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="font-semibold text-slate-900 dark:text-white">
                Продажи дизеля, неделя к неделе
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Конец ноября 2026, по отдельным данным
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { label: "Предыдущая неделя", pct: 100, cls: "bg-slate-400" },
                  { label: "Неделя спада", pct: 33, cls: "bg-rose-600" },
                ].map((b) => (
                  <div key={b.label}>
                    <div className="mb-1 flex justify-between text-sm text-slate-600 dark:text-slate-300">
                      <span>{b.label}</span>
                      <span>≈{b.pct}%</span>
                    </div>
                    <div className="h-8 w-full rounded-lg bg-slate-100 dark:bg-slate-700">
                      <div
                        className={`h-8 rounded-lg ${b.cls}`}
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-rose-600">
                Падение примерно на две трети за одну неделю
              </p>
            </div>

            <p className={p}>
              Регионы вводят лимиты продаж, на заправках очереди, страна
              переходит на импорт и топливо худшего качества. Это накладывается
              на прошлые кризисы и бьёт по логистике, сельскому хозяйству и
              повседневной жизни.
            </p>
          </section>

          <Photo
            id="1695561324569-5e47c76dc0a3"
            alt="Пустая заправка ночью"
            caption="Лимиты продаж и очереди на АЗС: удары по НПЗ дошли до потребителя"
          />

          {/* Section 4 */}
          <section className="mb-16">
            <SectionTitle n={4}>Экономика и настроения</SectionTitle>
            <p className={p}>
              Давление на экономику видно невооружённым глазом: растущие цены,
              нехватка рабочих рук в военной экономике, бюджетная нагрузка от
              выплат за контракт и компенсаций.
            </p>
            <p className={p}>
              Независимые опросы Левада-Центра показывают, что большинство
              по-прежнему считает: страна движется в правильном направлении. Но
              растёт доля тех, кто ждёт, что самое тяжёлое ещё впереди, — по
              последним данным, около половины. Поддержка войны в официальных
              цифрах держится, а усталость, тревога из-за мобилизации и бытовые
              трудности копятся — прежде всего за пределами крупных городов и
              среди тех, кого вербуют чаще всего.
            </p>
            <p className={p}>
              Информационный контроль продолжает усиливаться: независимые голоса
              вытесняют, повестку строят вокруг внешних угроз. Это постепенный
              процесс — внезапного зимнего отключения от внешнего мира не
              случилось.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-16">
            <SectionTitle n={5}>Логика Кремля</SectionTitle>
            <p className={p}>
              Августовский прогноз верно уловил главное противоречие: нужды
              войны против стабильности режима. Путин избегает второй формальной
              массовой мобилизации, потому что она политически токсична.
              Частичная мобилизация 2022 года вызвала массовый отъезд, протесты
              в ряде регионов и долгую обиду.
            </p>
            <p className={p}>
              Предпочтительная модель — «нормализованное» постоянное извлечение
              людей: высокие выплаты, региональные квоты, электронный учёт и
              тихое принуждение. Она работает, пока потери управляемы, а выплаты
              по карману бюджету. Риски растут, когда сужается круг готовых или
              поддающихся давлению — особенно в бедных регионах, которые уже
              отдали непропорционально много.
            </p>
            <p className={p}>
              Полная формальная мобилизация остаётся крайней мерой. Её
              вероятность растёт при крупной неудаче на фронте или новом обвале
              притока контрактников. Нынешний курс — «тихое» расширение набора и
              зимние удары по энергетике Украины (зеркально — украинские удары
              по российской энергетике и топливу). Более жёсткое закрытие страны
              выглядело бы как признак отчаяния и грозило бы бегством капитала,
              нервозностью элит и новой волной эмиграции среди тех, кто ещё
              может уехать.
            </p>
          </section>

          <Photo
            id="1774861630878-4475bd0b5799"
            alt="Нефтяные резервуары в заснеженной степи на рассвете"
            caption="Энергетика стала полем боя для обеих сторон"
          />

          {/* Section 6: forecast */}
          <section className="mb-16">
            <SectionTitle n={6}>Прогноз на зиму 2026–2027</SectionTitle>
            <div className="grid gap-4">
              {forecast.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {f.title}
                    </h3>
                    <span
                      className={`inline-flex h-6 items-center rounded-full px-2 text-sm font-medium ${levelStyle[f.level]}`}
                    >
                      {f.level === "Низкая" ? "Риск для режима: низкий" : "Вероятность: высокая"}
                    </span>
                  </div>
                  <p className="mt-2 text-slate-700 dark:text-slate-300">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 text-white sm:p-12">
            <h2 className="text-2xl font-bold">Итог</h2>
            <p className="mt-4 text-lg text-slate-200">
              Августовские прогнозы уловили реальную динамику — нехватку людей,
              экономическое трение и закручивание гаек, — но преувеличили
              скорость и масштаб «закрытия». Россия становится более закрытой,
              более милитаризованной и всё больше забирает у собственного
              населения. До полного советского локдауна она пока не дошла.
            </p>
            <p className="mt-4 text-lg text-slate-200">
              Ближайшие месяцы покажут, как далеко Кремль сможет растягивать
              нынешнюю модель, прежде чем цена отказа от формальной мобилизации
              станет выше цены её объявления.
            </p>
          </section>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-semibold text-btn-color hover:opacity-80"
          >
            ← Все статьи
          </Link>
        </article>
      </div>
    </PageAnimate>
  )
}
