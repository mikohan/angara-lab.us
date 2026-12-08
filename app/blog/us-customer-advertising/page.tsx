import PageAnimate from "@/components/PageAnimation"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Реклама для американца: что цепляет клиента из США",
  description:
    "Как американский клиент выбирает, кому позвонить: отзывы, прозрачная цена, скорость ответа и доказательства. Разбор на цифрах и пример рекламы с пояснениями.",
}

const img = (id: string, w = 2070) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

const keyNumbers = [
  {
    value: "97 %",
    label: "американцев читают отзывы о местном бизнесе",
    source: "BrightLocal, 2026",
  },
  {
    value: "47 %",
    label: "откажутся от компании, у которой меньше 20 отзывов",
    source: "BrightLocal, 2026",
  },
  {
    value: "97 %",
    label: "домовладельцев ждут прозрачную цену до того, как наймут мастера",
    source: "Housecall Pro, 1 000+ домовладельцев",
  },
  {
    value: "75 %",
    label: "выбирают компанию меньше чем за 30 минут",
    source: "BrightLocal, 2026",
  },
]

const principles = [
  {
    n: 1,
    title: "Чужие отзывы весят больше ваших слов",
    text: "Американец сначала смотрит, что о вас пишут другие. 74 % респондентов LocalImpact хотя бы раз выбирали более дорогого подрядчика, потому что у него были лучше отзывы. Важна и свежесть: по данным BrightLocal, 74 % смотрят только отзывы за последние три месяца.",
    todo: "Ставьте рейтинг и количество отзывов прямо в рекламу и в первый экран сайта. Отвечайте на каждый отзыв от имени владельца.",
  },
  {
    n: 2,
    title: "Цена видна сразу",
    text: "97 % домовладельцев ждут прозрачную цену до найма, а 77 % раздражают скрытые платежи. «Цена по запросу» для американца звучит как «будет дорого и с сюрпризами».",
    todo: "Пишите цену или «от $X» в рекламе. Перечислите, что входит в стоимость, и отдельно — что не входит.",
  },
  {
    n: 3,
    title: "Скорость ответа решает сделку",
    text: "97 % домовладельцев говорят, что скорость ответа влияет на выбор. Классическое исследование InsideSales: если связаться с заявкой в течение 5 минут, шанс довести её до разговора в 21 раз выше, чем через 30 минут. Клиент обычно сравнивает не больше трёх компаний — первая ответившая часто и забирает заказ.",
    todo: "Ответ на заявку — за минуты. Онлайн-запись, СМС и автоответ с конкретным временем звонка.",
  },
  {
    n: 4,
    title: "Доказательства вместо обещаний",
    text: "68 % домовладельцев хотят видеть фото или видео выполненной работы. Фраза «мы профессионалы» ничего не доказывает. Видео «до и после» доказывает за три секунды.",
    todo: "Реальные фото и видео ваших работ, ваш техник в кадре, конкретные цифры: температура, время, площадь.",
  },
  {
    n: 5,
    title: "Лицензия, страховка, гарантия",
    text: "В исследовании Tinuiti больше половины домовладельцев назвали «есть лицензия и страховка» одним из трёх главных качеств подрядчика. Гарантия снимает страх ошибиться.",
    todo: "«Licensed & Insured» и гарантию — крупно, рядом с кнопкой. Номер лицензии на сайте.",
  },
  {
    n: 6,
    title: "Цена всё равно важна",
    text: "Когда Modernize попросил домовладельцев назвать одну главную причину выбора, 40 % выбрали самую низкую цену. При этом 72 % готовы заплатить до 10 % больше за компанию с лучшей репутацией сервиса (Housecall Pro).",
    todo: "Покажите, за что клиент платит: отзывы, гарантия, скорость. Тогда ваша цена выглядит обоснованной даже выше рынка.",
  },
]

const contrast = [
  {
    topic: "Заголовок",
    habit: "«Профессиональная чистка мебели. Лучшее качество»",
    us: "Конкретный результат: «Pet stains gone in one visit»",
  },
  {
    topic: "Доказательства",
    habit: "«Мы профессионалы с большим опытом»",
    us: "Рейтинг, число отзывов, фото до/после, лицо техника",
  },
  {
    topic: "Цена",
    habit: "«Цена по запросу»",
    us: "«From $89» и что входит в стоимость",
  },
  {
    topic: "Тон",
    habit: "Официальный, обезличенный",
    us: "Разговорный, на «you», как сосед советует соседу",
  },
  {
    topic: "Ответ на заявку",
    habit: "«Перезвоним в течение дня»",
    us: "Ответ за минуты, онлайн-запись, СМС",
  },
  {
    topic: "Гарантия",
    habit: "Мелким шрифтом в договоре",
    us: "Крупно рядом с кнопкой: «100% satisfaction or we re-clean free»",
  },
]

const adLines = [
  {
    line: "Your couch survived the kids, the dog, and the party. Let’s make it look new again.",
    note: "Говорит о жизни клиента. Узнаваемая ситуация вместо описания услуги.",
  },
  {
    line: "⭐ 4.9 from 230+ Google reviews",
    note: "Чужое мнение и количество. Цифра 230 закрывает страх «мало отзывов».",
  },
  {
    line: "Pet stains & odors gone in one visit. Safe for kids and pets.",
    note: "Конкретный результат и главный страх родителей и владельцев животных.",
  },
  {
    line: "Sofa cleaning from $89. No hidden fees.",
    note: "Прозрачная цена. Клиент знает, чего ждать, ещё до звонка.",
  },
  {
    line: "Licensed & insured. Not happy? We re-clean for free.",
    note: "Снимает риск. Клиенту проще сказать «да».",
  },
  {
    line: "Book online in 60 seconds — we reply within 5 minutes.",
    note: "Один простой шаг и обещание скорости.",
  },
]

const checklist = [
  "В первой строке — результат или ситуация клиента",
  "Есть рейтинг и число отзывов",
  "Цена или «от $X» указана",
  "Есть реальные фото или видео работы",
  "Лицензия, страховка и гарантия видны рядом с кнопкой",
  "Одна кнопка и один понятный шаг",
  "Заявка получает ответ за минуты",
  "Текст звучит как живой человек, на «you»",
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
    name: "BrightLocal — Local Consumer Review Survey 2026",
    url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  {
    name: "BrightLocal — статистика локального поиска 2026",
    url: "https://brightlocal.com/resources/local-seo-statistics",
  },
  {
    name: "Housecall Pro — опрос 1 000+ домовладельцев США",
    url: "https://www.contractormag.com/around-the-web/news/55340108/homeowners-prioritize-experience-over-price-alone-new-housecall-pro-study-finds",
  },
  {
    name: "LocalImpact — как выбирают подрядчиков для дома",
    url: "https://localimpact.com/research/how-consumers-choose-home-service-providers",
  },
  {
    name: "Tinuiti — Home Services Marketing Study",
    url: "https://reports.tinuiti.com/tinuiti-home-services-marketing-study/page-6.html",
  },
  {
    name: "Modernize — что важно домовладельцам в 2026",
    url: "https://modernize.com/homeowner-insights/what-homeowners-will-prioritize-in-2026",
  },
  {
    name: "Скорость ответа на заявку: HBR и InsideSales (разбор Retell AI)",
    url: "https://www.retellai.com/blog/speed-to-lead",
  },
]

export default function UsCustomerAdvertising() {
  return (
    <PageAnimate>
      <div className="container mx-auto mb-32 max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="mt-20">
          {/* Title */}
          <header className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold tracking-widest text-btn-color uppercase">
              Маркетинг в США · Декабрь 2026
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-display-sm dark:text-white">
              Реклама для американца: что цепляет клиента из&nbsp;США
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Как американский клиент выбирает, кому позвонить, чему он верит и
              что заставляет его оставить заявку. Разбор на цифрах и пример
              рекламы с пояснениями
            </p>
            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-btn-color" />
          </header>

          {/* Hero image */}
          <div className="relative mb-16 aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={img("1631238426783-0fa98b5fb3be")}
              alt="Американский дом с флагом США"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <p className="absolute right-6 bottom-6 left-6 text-sm font-medium text-white opacity-90">
              Клиент из США решает быстро и верит другим клиентам
            </p>
          </div>

          {/* Intro */}
          <p className={p}>
            Русскоязычный маркетолог, который впервые делает рекламу для
            американцев, обычно пишет так, как привык: красиво, солидно и про
            компанию. Американский клиент читает рекламу иначе. Он ищет ответ на
            три вопроса: можно ли вам доверять, сколько это стоит и как быстро
            вы решите его проблему.
          </p>
          <p className={p}>
            Ниже — шесть принципов, на которых держится реклама услуг в США.
            Каждый подкреплён свежими исследованиями американских потребителей.
            В конце — разбор настоящего рекламного текста построчно и чек-лист.
          </p>

          {/* Key numbers */}
          <div className="my-12 grid gap-4 sm:grid-cols-2">
            {keyNumbers.map((k) => (
              <div
                key={k.label}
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
            <SectionTitle n={1}>Как американец ищет исполнителя</SectionTitle>
            <p className={p}>
              Путь короткий. 73 % локальных поисков начинаются с телефона. 72 %
              людей сравнивают три компании или меньше, а 75 % принимают решение
              быстрее чем за полчаса. Ваша реклама и первый экран сайта получают
              несколько секунд внимания.
            </p>
            <p className={p}>
              Меняется и место поиска. По данным BrightLocal, доля американцев,
              которые ищут местный бизнес через ИИ (ChatGPT, Gemini и другие),
              выросла с 6 % в 2025 году до 45 % в 2026-м. ИИ собирает ответ из
              ваших отзывов и сайта — значит, отзывы работают и там.
            </p>
          </section>

          <Photo
            id="1588058365548-9efe5acb8077"
            alt="Человек листает телефон"
            caption="Поиск, сравнение и выбор — за несколько минут с телефона"
          />

          {/* Section 2: principles */}
          <section className="mb-16">
            <SectionTitle n={2}>Шесть принципов, которые работают</SectionTitle>
            <div className="grid gap-4">
              {principles.map((x) => (
                <div
                  key={x.n}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
                      {x.n}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {x.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-slate-700 dark:text-slate-300">
                    {x.text}
                  </p>
                  <div className="mt-4 rounded-xl bg-btn-color/10 p-4">
                    <p className="text-sm font-semibold text-btn-color">
                      Что сделать
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                      {x.todo}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Photo
            id="1639465294781-d4d5d7319951"
            alt="Ряд звёзд рейтинга"
            caption="Рейтинг и число отзывов — первое, что проверяет клиент"
          />

          {/* Section 3: contrast */}
          <section className="mb-16">
            <SectionTitle n={3}>Привычки, которые стоит поменять</SectionTitle>
            <p className={p}>
              Типичные решения из русскоязычной рекламы и то, что в тех же
              местах ждёт американский клиент.
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="hidden grid-cols-[160px_1fr_1fr] gap-4 bg-slate-100 px-6 py-4 text-sm font-semibold text-slate-600 sm:grid dark:bg-slate-800 dark:text-slate-300">
                <span />
                <span>Привычно</span>
                <span>Работает в США</span>
              </div>
              {contrast.map((row, i) => (
                <div
                  key={row.topic}
                  className={`grid gap-2 px-6 py-4 sm:grid-cols-[160px_1fr_1fr] sm:gap-4 ${
                    i % 2
                      ? "bg-slate-50 dark:bg-slate-800/50"
                      : "bg-white dark:bg-slate-800"
                  }`}
                >
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {row.topic}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    {row.habit}
                  </p>
                  <p className="text-slate-800 dark:text-slate-100">{row.us}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: ad breakdown */}
          <section className="mb-16">
            <SectionTitle n={4}>Разбор рекламы построчно</SectionTitle>
            <p className={p}>
              Учебный пример объявления для чистки мягкой мебели в
              Лос-Анджелесе. Каждая строка закрывает один вопрос клиента.
            </p>
            <div className="grid gap-4">
              {adLines.map((a) => (
                <div
                  key={a.line}
                  className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:gap-6 dark:border-slate-700 dark:bg-slate-800"
                >
                  <p
                    lang="en"
                    className="font-semibold text-slate-900 dark:text-white"
                  >
                    {a.line}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {a.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Photo
            id="1675179181127-2c0666e2334d"
            alt="Женщина открывает дверь дома"
            caption="Клиент впускает в дом человека, которому доверяет. Реклама начинает это доверие"
          />

          {/* Section 5: checklist */}
          <section className="mb-16">
            <SectionTitle n={5}>Чек-лист перед запуском</SectionTitle>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
              <ul className="grid gap-4 sm:grid-cols-2">
                {checklist.map((c) => (
                  <li key={c} className="flex gap-4">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm text-white">
                      ✓
                    </span>
                    <span className="text-slate-700 dark:text-slate-200">
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <Photo
            id="1615800002234-05c4d488696c"
            alt="Светлая гостиная с чистым диваном"
            caption="Продаётся результат: чистый дом и спокойствие"
          />

          {/* Conclusion */}
          <section className="mb-16 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 text-white sm:p-12">
            <h2 className="text-2xl font-bold">Итог</h2>
            <p className="mt-4 text-lg text-slate-200">
              Американский клиент покупает уверенность: другие люди уже
              довольны, цена понятна, ответ придёт быстро, а если что-то пойдёт
              не так — компания всё исправит. Реклама, которая показывает эти
              четыре вещи с первой секунды, получает звонки.
            </p>
            <p className="mt-4 text-lg text-slate-200">
              Пишите для одного конкретного человека, показывайте результат и
              доказательства, отвечайте быстро. Это и есть «американский
              подход».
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
