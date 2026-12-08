import PageAnimate from "@/components/PageAnimation"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Без работы из-за ИИ: кто в зоне риска в маркетинге, видео и контенте",
  description:
    "Кто рискует потерять работу из-за ИИ, кому будет всё сложнее её найти и где спрос растёт. Маркетинг, видео и контент по данным WEF, Anthropic, Gartner и Upwork.",
}

const img = (id: string, w = 2070) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

const keyNumbers = [
  {
    value: "128 млн",
    label: "рабочих мест вытеснят технологии к 2032 году",
    source: "WEF, Future of Jobs Report 2027",
  },
  {
    value: "64,8 %",
    label: "задач маркетолога ИИ уже умеет выполнять",
    source: "Anthropic, Labor Market Impacts of AI",
  },
  {
    value: "18 %",
    label:
      "директоров по маркетингу уже сократили junior-позиции из-за автоматизации",
    source: "Gartner, опрос 1 300 руководителей",
  },
  {
    value: "−33 %",
    label: "заказов на тексты на Upwork после выхода ChatGPT",
    source: "Bloomberry, 5 млн вакансий",
  },
]

type Risk = "high" | "medium" | "low"

const riskMeta: Record<
  Risk,
  { label: string; bar: string; width: string; chip: string }
> = {
  high: {
    label: "Высокий риск: 1–3 года",
    bar: "bg-rose-600",
    width: "85%",
    chip: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  },
  medium: {
    label: "Средний риск: профессия меняется",
    bar: "bg-amber-500",
    width: "55%",
    chip: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
  low: {
    label: "Низкий риск: спрос растёт",
    bar: "bg-emerald-500",
    width: "20%",
    chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
}

const jobs: { risk: Risk; title: string; why: string }[] = [
  {
    risk: "high",
    title: "Копирайтер шаблонных текстов",
    why: "Описания товаров, SEO-статьи, посты по шаблону. ИИ пишет их за секунды.",
  },
  {
    risk: "high",
    title: "Переводчик и локализатор",
    why: "Машинный перевод закрывает основную массу заказов, ставки падают.",
  },
  {
    risk: "high",
    title: "Junior-маркетолог на исполнении",
    why: "Отчёты, рассылки, выгрузки, контент-планы. Первое, что уходит в автоматизацию.",
  },
  {
    risk: "high",
    title: "Телемаркетинг и первая линия поддержки",
    why: "Голосовые и чат-боты отвечают на типовые вопросы круглосуточно.",
  },
  {
    risk: "high",
    title: "Дизайнер баннеров и шаблонной графики",
    why: "Генераторы изображений делают десятки вариантов креатива под каждую площадку.",
  },
  {
    risk: "high",
    title: "Монтажёр на рутине",
    why: "Нарезка, субтитры, удаление пауз и цветокоррекция выполняются автоматически.",
  },
  {
    risk: "high",
    title: "Диктор рекламы и закадровой озвучки",
    why: "Синтез голоса даёт готовую озвучку на любом языке за минуты.",
  },
  {
    risk: "medium",
    title: "SMM-менеджер",
    why: "Посты и ответы пишет ИИ. Остаётся работа с сообществом и стратегия.",
  },
  {
    risk: "medium",
    title: "Таргетолог",
    why: "Рекламные кабинеты сами подбирают аудитории и креативы. Ценность — в гипотезах и аналитике.",
  },
  {
    risk: "medium",
    title: "Аниматор и 3D-художник",
    why: "ИИ-видео берёт на себя простую анимацию. Сложные сцены и авторский стиль остаются за людьми.",
  },
  {
    risk: "low",
    title: "Маркетолог-стратег и аналитик",
    why: "Решает, что делать и зачем. Проверяет гипотезы и отвечает за результат.",
  },
  {
    risk: "low",
    title: "Продюсер и режиссёр",
    why: "Собирает идею, людей и инструменты в результат. ИИ здесь — ускоритель.",
  },
  {
    risk: "low",
    title: "Оператор живой съёмки",
    why: "Реальные люди, места и события. Доверие к настоящей съёмке только растёт.",
  },
  {
    risk: "low",
    title: "Специалист по ИИ-видео",
    why: "Самый быстрорастущий навык на Upwork в 2026 году.",
  },
]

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

const sources = [
  {
    name: "World Economic Forum — Future of Jobs Report 2027 (3 декабря 2026)",
    url: "https://www.weforum.org/media/future-of-jobs-report-2027-89-million-net-new-jobs-2032",
  },
  {
    name: "Anthropic — Labor Market Impacts of AI (обзор eMarketer)",
    url: "https://www.emarketer.com/content/marketing-specialists-land-top-10-jobs-risk-due-ai-anthropic-study",
  },
  {
    name: "Gartner и Marketing Week — сокращение junior-ролей в маркетинге",
    url: "https://www.marketingweek.com/ai-traditional-entry-level-job-cuts/",
  },
  {
    name: "AMA — State of Marketing Careers Report 2026",
    url: "https://ama.org/marketing-news/2026-career-report",
  },
  {
    name: "Оксфордский институт интернета — фриланс-рынок после ChatGPT",
    url: "https://www.oii.ox.ac.uk/the-winners-and-losers-of-generative-ai-in-the-freelance-job-market/",
  },
  {
    name: "MarTech — 47 % B2B-компаний сократили маркетинговые роли из-за ИИ",
    url: "https://martech.org/ai-is-powering-the-loss-of-marketing-jobs/",
  },
  {
    name: "CVL Economics и BLS о монтажёрах и кино (сводка TryUncle)",
    url: "https://tryuncle.com/learn/ai-at-work/will-ai-replace-video-editors",
  },
  {
    name: "Brookings — заказы и доходы фрилансеров после генеративного ИИ",
    url: "https://www.brookings.edu/articles/is-generative-ai-a-job-killer/",
  },
]

export default function AiJobsMarketingVideo() {
  return (
    <PageAnimate>
      <div className="container mx-auto mb-32 max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="mt-20">
          {/* Title */}
          <header className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold tracking-widest text-btn-color uppercase">
              Аналитика · Декабрь 2026
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-display-sm dark:text-white">
              Без работы из-за ИИ: кто в зоне риска в маркетинге, видео и контенте
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Кто рискует потерять работу, кому будет всё сложнее её найти
              и где спрос растёт. Разбор по свежим данным WEF, Anthropic,
              Gartner и Upwork
            </p>
            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-btn-color" />
          </header>

          {/* Hero image */}
          <div className="relative mb-16 aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={img("1644165918597-f182dc5e43f8")}
              alt="Рука робота держит ноутбук"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <p className="absolute right-6 bottom-6 left-6 text-sm font-medium text-white opacity-90">
              ИИ забирает задачи раньше, чем должности
            </p>
          </div>

          {/* Intro */}
          <p className={p}>
            3 декабря 2026 года Всемирный экономический форум выпустил новый
            доклад о будущем профессий. Работодатели ждут, что к 2032 году
            появится 217 миллионов новых рабочих мест, а 128 миллионов исчезнут.
            Генеративный и «агентный» ИИ назван главной причиной сокращений. Сам
            ИИ, по оценке доклада, создаст около 19 миллионов рабочих мест и
            вытеснит около 18 миллионов.
          </p>
          <p className={p}>
            Маркетинг, видео и контент — в первой волне. В списке профессий с
            самыми большими потерями есть графические дизайнеры и телемаркетинг.
            Разбираемся, кого это касается уже сейчас, кто на очереди и где
            спрос растёт.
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
            <SectionTitle n={1}>
              Как ИИ заменяет людей на самом деле
            </SectionTitle>
            <p className={p}>
              Громких увольнений «из-за ИИ» мало. Компании действуют тише: когда
              сотрудник уходит, его место просто остаётся пустым, а задачи
              забирают инструменты. По данным MarTech, 47 % компаний в B2B
              сократили маркетинговые роли из-за ИИ — чаще всего именно так, без
              объявлений.
            </p>
            <p className={p}>
              Американская ассоциация маркетинга (AMA) видит ту же картину:
              число маркетинговых вакансий всё ещё на 27 % ниже, чем до
              пандемии. Старшие и стратегические позиции держатся, а роли,
              построенные на исполнении, сокращаются. Gartner прогнозирует, что
              к 2030 году сильные маркетинговые команды уберут «нижние ступени»
              карьерной лестницы целиком.
            </p>
            <blockquote className="my-8 border-l-4 border-btn-color pl-6 text-xl font-medium text-slate-900 dark:text-white">
              Первыми уходят задачи, которые можно описать инструкцией. Чем
              точнее работа укладывается в шаблон, тем быстрее её заберёт ИИ.
            </blockquote>
          </section>

          {/* Section 2: risk map */}
          <section className="mb-16">
            <SectionTitle n={2}>Карта риска: 14 профессий</SectionTitle>
            <p className={p}>
              Мы свели данные исследований в одну шкалу. Риск — оценка редакции:
              насколько быстро ИИ заберёт основную часть задач профессии.
            </p>

            {(["high", "medium", "low"] as Risk[]).map((level) => (
              <div key={level} className="mb-8">
                <span
                  className={`inline-flex h-8 items-center rounded-full px-4 text-sm font-semibold ${riskMeta[level].chip}`}
                >
                  {riskMeta[level].label}
                </span>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {jobs
                    .filter((j) => j.risk === level)
                    .map((j) => (
                      <div
                        key={j.title}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
                      >
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                          {j.title}
                        </h3>
                        <div className="mt-2 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                          <div
                            className={`h-2 rounded-full ${riskMeta[level].bar}`}
                            style={{ width: riskMeta[level].width }}
                          />
                        </div>
                        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                          {j.why}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </section>

          <Photo
            id="1572044162444-ad60f128bdea"
            alt="Дизайнер работает с графическим планшетом и палитрой цветов"
            caption="Шаблонный дизайн и тексты — первая зона, где ИИ заменяет исполнителей"
          />

          {/* Section 3 */}
          <section className="mb-16">
            <SectionTitle n={3}>Тексты, переводы и дизайн</SectionTitle>
            <p className={p}>
              Здесь удар уже случился, и его видно в цифрах. Bloomberry
              проанализировала 5 миллионов вакансий на Upwork: заказов на тексты
              стало меньше на 33 %, на переводы — на 19 %, а ставки переводчиков
              упали больше чем на 20 %.
            </p>
            <p className={p}>
              Исследование Оксфордского института интернета по трём миллионам
              фриланс-заказов подтверждает: после выхода ChatGPT спрос на
              копирайтинг и перевод заметно снизился. Brookings считает, что
              фрилансеры в профессиях, наиболее открытых для ИИ, получили на 2 %
              меньше контрактов и на 5 % меньше дохода.
            </p>
            <p className={p}>
              Anthropic оценивает, что ИИ способен выполнять 64,8 % текущих
              задач маркетолога, и ставит маркетинг на пятое место среди
              профессий с наибольшим влиянием ИИ. Графические дизайнеры впервые
              вошли в список быстро сокращающихся профессий ещё в докладе WEF
              2025 года и остаются в нём в 2027-м.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-16">
            <SectionTitle n={4}>Видео и звук</SectionTitle>
            <p className={p}>
              В видео ИИ забирает механическую часть работы: расшифровку,
              удаление пауз, черновую сборку, подбор цвета и субтитры. Это
              происходит без участия человека уже сейчас.
            </p>
            <p className={p}>
              Опрос CVL Economics среди руководителей кино-, ТВ- и анимационных
              компаний показал: трое из четырёх говорят, что ИИ уже сократил или
              объединил должности в их подразделении. Прогноз опроса — около 21
              % рабочих мест в американском кино, ТВ и анимации (примерно 118
              500) затронет ИИ.
            </p>
          </section>

          <Photo
            id="1574717024653-61fd2cf4d44d"
            alt="Монтажная линейка видеоредактора на тёмном экране"
            caption="Нарезка, субтитры и черновой монтаж уже выполняются автоматически"
          />

          <section className="mb-16">
            <p className={p}>
              При этом рынок видео растёт. Бюро статистики труда США
              прогнозирует рост числа видеомонтажёров на 2–3 % до 2034 года, а
              генерация и монтаж ИИ-видео стали самым быстрорастущим навыком на
              Upwork в 2026 году. Профессия разделяется: монтажёр-«нарезчик»
              уступает место монтажёру, который управляет ИИ и отвечает за
              историю.
            </p>
            <p className={p}>
              Сильнее всего под ударом голос. Синтез речи уже озвучивает
              рекламу, обучающие ролики и переводы видео на другие языки.
              Дикторы типовой рекламы и закадрового текста — в зоне высокого
              риска.
            </p>
          </section>

          <Photo
            id="1478737270239-2f02b77fc618"
            alt="Студийный микрофон крупным планом"
            caption="Синтез голоса забирает типовую озвучку рекламы и обучающих видео"
          />

          {/* Section 5 */}
          <section className="mb-16">
            <SectionTitle n={5}>Кто выигрывает</SectionTitle>
            <p className={p}>
              Спрос смещается от исполнения к решениям. Gartner советует
              директорам по маркетингу при найме оценивать стратегическое и
              критическое мышление, а исполнительские навыки отходят на второй
              план. AMA отмечает, что именно эти навыки — адаптивность,
              критическое мышление, коммуникацию — ИИ повторяет хуже всего.
            </p>
            <ul className="mb-6 space-y-4">
              {[
                "Маркетологи, которые ставят гипотезы и отвечают за результат в деньгах и заявках",
                "Продюсеры и режиссёры, которые собирают команду из людей и ИИ-инструментов",
                "Операторы и авторы живого контента: реальные люди, места и события",
                "Специалисты по ИИ-видео и автоматизации контент-производства",
              ].map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <span className="text-lg text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <Photo
            id="1612544409025-e1f6a56c1152"
            alt="Съёмочная группа работает в павильоне со светом и камерами"
            caption="Живая съёмка, люди и события остаются за людьми"
          />

          {/* Section 6 */}
          <section className="mb-16">
            <SectionTitle n={6}>Что делать, если вы в зоне риска</SectionTitle>
            <div className="grid gap-4">
              {[
                {
                  t: "Переведите себя из исполнителя в оператора ИИ",
                  d: "Освойте инструменты, которые делают вашу работу, и продавайте скорость и объём, которые они дают.",
                },
                {
                  t: "Отвечайте за результат",
                  d: "Заявки, продажи, просмотры, удержание. Человек, который отвечает за цифру, ценнее человека, который сдаёт задачи.",
                },
                {
                  t: "Стройте процесс",
                  d: "Компании ищут людей, которые соберут конвейер «идея → контент → публикация → анализ» из ИИ и людей.",
                },
                {
                  t: "Учитесь каждый квартал",
                  d: "По оценке WEF, 64 работника из 100 понадобится обучение до 2032 года. Инструменты меняются быстрее, чем профессии.",
                },
              ].map((x, i) => (
                <div
                  key={x.t}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {x.t}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      {x.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 text-white sm:p-12">
            <h2 className="text-2xl font-bold">Итог</h2>
            <p className="mt-4 text-lg text-slate-200">
              ИИ забирает задачи раньше, чем должности. Первыми уходят шаблонные
              тексты, переводы, баннеры, нарезка видео и типовая озвучка. Дальше
              меняются SMM, таргет и анимация. Выигрывают те, кто управляет
              инструментами и отвечает за результат.
            </p>
            <p className="mt-4 text-lg text-slate-200">
              Профессия «маркетолог» остаётся. Меняется её содержание: меньше
              ручной работы, больше решений, гипотез и цифр.
            </p>
          </section>

          {/* Sources */}
          <section className="mb-16">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Источники
            </h2>
            <ul className="space-y-2">
              {sources.map((s) => (
                <li key={s.url} className="text-sm">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-btn-color hover:opacity-80"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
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
