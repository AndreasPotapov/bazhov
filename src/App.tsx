import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { russian } from "multilingual-stemmer";
import { books as seedBooks } from "./data/books";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import MiniSearch from "minisearch";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// --- ТИПЫ ---
type TocEntry = { title: string; page: number };

type Book = {
  id: string;
  title: string;
  authors: string[];
  year?: number;
  publisher?: string;
  category?: string;
  categories?: string[];
  genres?: string[];
  annotation?: string;
  shelf?: string;
  rack?: string;
  inventoryNumber?: string;
  pdfPath?: string;
  pdfUrl?: string;
  pdfFileName?: string;
  published?: boolean;
  ocrUrl?: string;
  processing?: boolean;
  coverUrl?: string;
  toc?: TocEntry[];
};

// --- НАЗВАНИЯ ШКАФОВ ---
const RACK_NAMES: Record<string, string> = {
  "1": "Детская",
  "2": "Коридор",
  "3": "Спальня: Танк",
  "4": "Спальня: Стол",
  "5": "Спальня: Ермак",
  "6": "Спальня: Вазы"
};

// --- РУБРИКАТОР ---
const RUBRICATOR = [
  {
    id: "book-editions", name: "Художественная литература",
    genres: [
      "Романы", "Повести", "Рассказы и новеллы", "Очерки", "Поэзия",
      "Историческая проза", "Социальная и реалистическая проза",
      "Приключенческая проза", "Биографическая проза", "Мемуары и воспоминания",
      "Юмор и сатира", "Мистика и фантастика", "Триллеры и детективы",
      "Произведения об Урале", "Произведения уральских писателей",
      "Стихотворения", "Поэмы", "Баллады", "Лирическая поэзия", "Эпическая поэзия",
      "Сатирическая поэзия", "Народная поэзия", "Поэзия уральских авторов",
      "Пьесы", "Драмы", "Комедии", "Трагедии", "Историческая драматургия",
      "Драматические произведения для детей", "Сказы П. П. Бажова",
      "Сказы других уральских писателей", "Литературные сказания",
      "Сказовые циклы", "Сказы о горняках и мастерах",
      "Сказы о природе и богатствах Урала", "Народные песни", "Народные сказки",
      "Былины и эпос", "Фольклорные сборники", "Уральские легенды и предания",
      "Загадки, пословицы и поговорки", "Детская поэзия", "Сказы для детей",
      "Познавательная и краеведческая литература для детей",
      "Литературные и народные сказки", "Детские рассказы и повести",
      "Иллюстрированные детские издания", "Книги для дошкольников",
      "Книги для младшего школьного возраста", "Книги для подростков",
      "Биографии", "Автобиографии", "Мемуары", "Воспоминания", "Дневники",
      "Письма и переписка", "Документальная проза", "Публицистика", "Эссе",
      "Литературная критика", "Статьи", "Литературные миниатюры",
      "Путевые заметки", "Репортажи", "Фельетон и памфлет", "Интервью и беседа"
    ]
  },
  {
    id: "periodicals", name: "Периодические издания",
    genres: [
      "Литературные журналы", "Научные журналы", "Исторические журналы",
      "Краеведческие журналы", "Детские журналы", "Общественно-культурные журналы",
      "Газеты", "Литературные альманахи", "Научные периодические сборники"
    ]
  },
  {
    id: "cartographic", name: "Картографические издания",
    genres: [
      "Географические карты", "Исторические карты", "Топографические карты",
      "Геологические карты", "Карты Урала", "Карты Екатеринбурга и Свердловской области",
      "Атласы", "Планы городов и населённых пунктов"
    ]
  },
  {
    id: "reference", name: "Справочные издания",
    genres: [
      "Энциклопедии", "Литературные энциклопедии", "Исторические энциклопедии",
      "Словари", "Толковые словари", "Фольклорные словари",
      "Литературоведческие словари", "Географические справочники",
      "Минералогические справочники", "Библиографические указатели", "Каталоги",
      "Путеводители"
    ]
  },
  {
    id: "educational", name: "Учебные и методические издания",
    genres: [
      "Учебники", "Учебные пособия", "Методические рекомендации",
      "Методические разработки", "Хрестоматии", "Сборники упражнений",
      "Материалы для преподавателей", "Материалы для внеклассного чтения",
      "Пособия по краеведению", "Пособия по литературе и фольклору"
    ]
  },
  {
    id: "scientific", name: "Научные издания",
    genres: [
      "Монографии", "Диссертации", "Авторефераты диссертаций", "Научные статьи",
      "Сборники научных работ", "Материалы конференций",
      "Литературоведческие исследования", "Фольклористические исследования",
      "Исторические исследования", "Этнографические исследования",
      "Геологические и минералогические исследования", "Искусствоведческие исследования"
    ]
  },
  {
    id: "collections", name: "Сборники и собрания сочинений",
    genres: [
      "Собрания сочинений П. П. Бажова", "Сборники сказов", "Сборники рассказов",
      "Сборники стихотворений", "Сборники народного фольклора",
      "Сборники уральских писателей", "Антологии", "Коллективные литературные сборники",
      "Избранные произведения", "Тематические литературные сборники"
    ]
  },
  {
    id: "special-formats", name: "Издания специального формата",
    genres: [
      "Иллюстрированные издания", "Альбомы", "Фотоальбомы", "Коллекционные издания",
      "Книги с автографами", "Факсимильные издания", "Редкие и старинные издания"
    ]
  }
];

// --- КОМПОНЕНТ ВЫБОРА РУБРИК ---
function RubricatorSelector({
  selectedCategories,
  selectedGenres,
  onChange
}: {
  selectedCategories: string[];
  selectedGenres: string[];
  onChange: (cats: string[], genres: string[]) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggleCategory = (catName: string) => {
    const cat = RUBRICATOR.find(c => c.name === catName);
    if (!cat) return;

    if (selectedCategories.includes(catName)) {
      onChange(
        selectedCategories.filter(c => c !== catName),
        selectedGenres.filter(g => !cat.genres.includes(g))
      );
    } else {
      onChange(
        [...selectedCategories, catName],
        [...new Set([...selectedGenres, ...cat.genres])]
      );
    }
  };

  const toggleGenre = (genreName: string, parentCatName: string) => {
    const cat = RUBRICATOR.find(c => c.name === parentCatName);
    if (!cat) return;

    let newGenres: string[];
    let newCategories = [...selectedCategories];

    if (selectedGenres.includes(genreName)) {
      newGenres = selectedGenres.filter(g => g !== genreName);
      newCategories = newCategories.filter(c => c !== parentCatName);
    } else {
      newGenres = [...selectedGenres, genreName];
      const allCatGenresSelected = cat.genres.every(g => newGenres.includes(g));
      if (allCatGenresSelected && !newCategories.includes(parentCatName)) {
        newCategories.push(parentCatName);
      }
    }

    onChange(newCategories, newGenres);
  };

  const reset = () => onChange([], []);

  return (
    <div className="dropdown-container" style={{ position: 'relative', zIndex: 50 }}>
      <button
        type="button"
        className="dropdown-btn"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%', textAlign: 'left', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          background: 'var(--color-surface)', color: 'var(--color-text)',
          border: '1.5px solid var(--color-border)', padding: '10px 14px',
          borderRadius: '6px', fontWeight: 400, fontSize: '0.95rem'
        }}
      >
        <span>
          {selectedCategories.length === 0 && selectedGenres.length === 0
            ? "Все категории и жанры"
            : `Выбрано: ${selectedCategories.length} кат., ${selectedGenres.length} жанров`}
        </span>
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 1000,
            background: 'var(--color-surface)', border: '1.5px solid var(--color-border)',
            borderRadius: '6px', maxHeight: '300px', overflowY: 'auto',
            padding: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px',
            borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>
            <button type="button" className="secondary" onClick={reset}
              style={{ fontSize: '12px', padding: '4px 8px' }}>Сбросить выбор</button>
            <button type="button" className="secondary" onClick={() => setIsOpen(false)}
              style={{ fontSize: '12px', padding: '4px 8px' }}>Закрыть</button>
          </div>

          {RUBRICATOR.map(cat => {
            const isExpanded = expanded.includes(cat.id);
            const isCatSelected = selectedCategories.includes(cat.name);
            return (
              <div key={cat.id} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 0' }}>
                  <button type="button" onClick={() =>
                    setExpanded(prev => prev.includes(cat.id) ? prev.filter(x => x !== cat.id) : [...prev, cat.id])
                  } style={{ background: 'none', border: 'none', cursor: 'pointer', width: '20px', padding: 0, fontSize: '12px', color: 'var(--color-muted)' }}>
                    {isExpanded ? "▼" : "►"}
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                    onClick={() => toggleCategory(cat.name)}>
                    <input type="checkbox" checked={isCatSelected}
                      onChange={(e) => { e.stopPropagation(); toggleCategory(cat.name); }}
                      style={{ margin: 0, width: '16px', height: '16px', cursor: 'pointer' }} />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-green)' }}>
                      {cat.name}
                    </span>
                  </div>
                </div>
                {isExpanded && (
                  <div style={{ marginLeft: '28px', display: 'grid', gap: '4px', marginTop: '4px' }}>
                    {cat.genres.map(g => (
                      <div key={g} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '13px' }}
                        onClick={() => toggleGenre(g, cat.name)}>
                        <input type="checkbox" checked={selectedGenres.includes(g)}
                          onChange={(e) => { e.stopPropagation(); toggleGenre(g, cat.name); }}
                          style={{ margin: 0, width: '16px', height: '16px', cursor: 'pointer' }} />
                        <span style={{ color: 'var(--color-text)' }}>{g}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// --- НОРМАЛИЗАЦИЯ ---
function normalizeBook(value: any): Book {
  const authors = Array.isArray(value.authors)
    ? value.authors.map((a: any) => String(a).trim()).filter(Boolean)
    : String(value.authors ?? "").split(/[|;]/).map((a: string) => a.trim()).filter(Boolean);

  const year = typeof value.year === "number"
    ? value.year
    : value.year && /^\d{1,4}$/.test(String(value.year)) ? Number(value.year) : undefined;

  const legacyGenre = value.genre;
  const genres = Array.isArray(value.genres)
    ? value.genres.map(String).filter(Boolean)
    : typeof legacyGenre === "string" ? [legacyGenre] : [];

  const rawCategories = value.categories;
  const categories = Array.isArray(rawCategories)
    ? rawCategories.map(String).filter(Boolean)
    : value.category ? [String(value.category).trim()].filter(Boolean) : [];

  const rawToc = value.toc;
  const toc: TocEntry[] = Array.isArray(rawToc)
    ? rawToc
        .filter((t: any) => t && typeof t.title === "string" && typeof t.page === "number")
        .map((t: any) => ({ title: String(t.title).trim(), page: Number(t.page) }))
        .filter((t: TocEntry) => t.title && t.page > 0)
    : [];

  return {
    id: String(value.id ?? "").trim(),
    title: String(value.title ?? "").trim(),
    authors,
    year,
    publisher: String(value.publisher ?? "").trim(),
    category: String(value.category ?? categories[0] ?? "").trim(),
    categories,
    genres,
    annotation: String(value.annotation ?? "").trim(),
    rack: String(value.rack ?? "").trim(),
    shelf: String(value.shelf ?? "").trim(),
    inventoryNumber: String(value.id ?? "").trim(),
    pdfPath: String(value.pdfPath ?? "").trim(),
    pdfUrl: String(value.pdfUrl ?? "").trim(),
    ocrUrl: String(value.ocrUrl ?? "").trim(),
    pdfFileName: String(value.pdfFileName ?? "").trim(),
    published: value.published !== false,
    processing: value.processing,
    coverUrl: String(value.coverUrl ?? "").trim() || undefined,
    toc,
  };
}

// --- ПОИСК ---
function stemText(text: string): string[] {
  const normalized = text.toLocaleLowerCase("ru-RU").replaceAll("ё", "е");
  return normalized
    .split(/[^a-zа-я0-9]+/i)
    .filter(Boolean)
    .map((word) => (word.length === 1 ? word : russian(word) || word));
}
// Склеивает инициалы: "А. С." → "ас", "П.П." → "пп", "И. И." → "ии"
function normalizeInitials(text: string): string {
  return text
    .toLocaleLowerCase("ru-RU")
    .replaceAll("ё", "е")
    // склеиваем идущие подряд инициалы: "а. с." → "ас"
    .replace(/([а-яa-z])\.\s*(?=[а-яa-z]\.)/gi, "$1")
    // убираем оставшиеся точки (одиночные инициалы и т.п.)
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function normalizeAuthorText(text: string): string {
  return text.toLocaleLowerCase("ru-RU").replaceAll("ё", "е");
}

// Разбивает строку автора на токены:
// "А. С. Пушкин" → ["а", "с", "пушкин", "ас"]
// "Александр Пушкин" → ["александр", "пушкин"]
function tokenizeAuthorText(text: string): string[] {
  const normalized = normalizeAuthorText(text);
  const tokens: string[] = [];
  const initialRunRe = /(?:[а-яa-z]\.\s*)+/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = initialRunRe.exec(normalized)) !== null) {
    const before = normalized.slice(lastIndex, match.index);
    tokens.push(...before.split(/[^а-яa-z0-9]+/i).filter(Boolean));

    const letters = match[0].replace(/[^а-яa-z]/gi, "").split("");
    tokens.push(...letters);
    if (letters.length > 1) tokens.push(letters.join(""));

    lastIndex = match.index + match[0].length;
  }

  const after = normalized.slice(lastIndex);
  tokens.push(...after.split(/[^а-яa-z0-9]+/i).filter(Boolean));

  return Array.from(new Set(tokens));
}

function authorMatchesQuery(author: string, query: string): boolean {
  const qTokens = normalizeAuthorText(query)
    .split(/[^а-яa-z0-9]+/i)
    .filter(Boolean);
  if (qTokens.length === 0) return true;

  const aTokens = tokenizeAuthorText(author);

  return qTokens.every(q => {
    if (q.length === 1) {
      // одиночная буква: инициал или начало слова
      return aTokens.some(t => t === q || t.startsWith(q));
    }
    return aTokens.some(t => t.includes(q));
  });
}
function bookStems(book: Book): string[] {
  const text = [
    book.title, ...book.authors, book.publisher, ...(book.categories || []),
    ...(book.genres || []), book.annotation, book.inventoryNumber,
    book.year?.toString(), book.rack, book.shelf,
  ].filter(Boolean).join(" ");
  return stemText(text);
}

function matchesSearch(book: Book, query: string): boolean {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return true;

  const rawBookText = [
    book.title, ...book.authors, book.publisher, ...(book.categories || []),
    ...(book.genres || []), book.annotation, book.inventoryNumber,
    book.year?.toString(), book.rack, book.shelf,
  ].filter(Boolean).join(" ").toLowerCase();

  // 1. Прямое вхождение слов (как было) — ловит "Бажов П"
  const queryWords = cleanQuery.split(/[^a-zа-яё0-9]+/i).filter(Boolean);
  if (queryWords.length > 0) {
    const rawMatches = queryWords.every(word => rawBookText.includes(word));
    if (rawMatches) return true;
  }

  // 2. НОВОЕ: проверка по нормализованным инициалам — ловит "Бажов ПП", "ПП", "АС Пушкин"
  const normBookText = normalizeInitials(rawBookText);
  const normQuery = normalizeInitials(cleanQuery);
  if (normQuery) {
    const normQueryWords = normQuery.split(/\s+/).filter(Boolean);
    if (normQueryWords.length > 0 && normQueryWords.every(w => normBookText.includes(w))) {
      return true;
    }
  }

  // 3. Стемминг (как было)
  const queryStems = stemText(query);
  if (queryStems.length === 0) return true;
  const bookStemList = bookStems(book);
  return queryStems.every((stem) => bookStemList.includes(stem));
}

function sanitizeFilename(name: string): string {
  return name
    .replace(/[\/\\:*?"<>|]/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200) || "book";
}

function getPdfUrl(book: Book): string {
  const bucketUrl = "https://storage.yandexcloud.net/bazhov-library-files";

  // 1. Если в базе есть ссылка (pdfUrl)
  if (book.pdfUrl) {
    if (book.pdfUrl.startsWith("http")) {
      // Автоматически исправляем старый путь /books/ на /scanned_books/
      if (book.pdfUrl.includes("/books/")) {
        return book.pdfUrl.replace("/books/", "/scanned_books/");
      }
      return book.pdfUrl;
    }
    return `${import.meta.env.BASE_URL}${book.pdfUrl.replace(/^\//, "")}`;
  }

  // 2. Если есть pdfPath
  if (book.pdfPath) {
    if (book.pdfPath.startsWith("http")) {
      if (book.pdfPath.includes("/books/")) {
        return book.pdfPath.replace("/books/", "/scanned_books/");
      }
      return book.pdfPath;
    }
    return `${import.meta.env.BASE_URL}${book.pdfPath.replace(/^\//, "")}`;
  }

  // 3. Если ссылок нет вообще, но есть ID — генерируем путь к scanned_books
  if (book.id) {
    return `${bucketUrl}/scanned_books/${book.id}.pdf`;
  }

  return "";
}

// НОВАЯ ФУНКЦИЯ: Автоматически формирует путь к обложке в S3, если в базе пусто
function getCoverUrl(book: Book): string {
  if (book.coverUrl && book.coverUrl.startsWith("http")) return book.coverUrl;
  if (book.coverUrl) return `${import.meta.env.BASE_URL}${book.coverUrl.replace(/^\//, "")}`;
  if (book.id) {
    return `https://storage.yandexcloud.net/bazhov-library-files/books/${book.id}_cover.jpg`;
  }
  return "";
}

// --- PDF-ОБЛОЖКА ---
const coverCache = new Map<string, string>();

function PdfCover({ src, coverUrl, alt, onLoad }: { src: string; coverUrl?: string; alt: string; onLoad?: () => void }) {
  const onLoadCalledRef = useRef(false);

  const fireOnLoad = useCallback(() => {
    if (!onLoadCalledRef.current && onLoad) {
      onLoadCalledRef.current = true;
      onLoad();
    }
  }, [onLoad]);

  if (coverUrl) {
    return (
      <div className="cover-wrap">
        <img
          className="cover-image"
          src={coverUrl}
          alt={alt}
          loading="lazy"
          onLoad={fireOnLoad}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
            fireOnLoad();
          }}
        />
      </div>
    );
  }

  if (!src) {
    return (
      <div className="cover-wrap">
        <div className="cover-placeholder">Нет обложки</div>
      </div>
    );
  }

  return <PdfRenderCover src={src} alt={alt} onLoad={onLoad} />;
}

function PdfRenderCover({ src, alt, onLoad }: { src: string; alt: string; onLoad?: () => void }) {
  const [dataUrl, setDataUrl] = useState<string | null>(() => coverCache.get(src) ?? null);
  const [failed, setFailed] = useState(false);
  const onLoadCalledRef = useRef(false);

  useEffect(() => {
    if (dataUrl) return;
    let cancelled = false;

    (async () => {
      try {
        const loadingTask = pdfjsLib.getDocument({ url: src });
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas 2D context unavailable");

        await page.render({ canvasContext: ctx, canvas, viewport }).promise;
        const data = canvas.toDataURL("image/jpeg", 0.85);
        coverCache.set(src, data);

        if (!cancelled) setDataUrl(data);
      } catch (e) {
        console.error("[PdfRenderCover] failed to render:", src, e);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => { cancelled = true; };
  }, [src, dataUrl]);

  useEffect(() => {
    if ((dataUrl || failed) && !onLoadCalledRef.current && onLoad) {
      onLoadCalledRef.current = true;
      onLoad();
    }
  }, [dataUrl, failed, onLoad]);

  if (failed) {
    return (
      <div className="cover-wrap">
        <div className="cover-placeholder">Обложка недоступна</div>
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div className="cover-wrap">
        <div className="cover-placeholder">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="cover-wrap">
      <img className="cover-image" src={dataUrl} alt={alt} />
    </div>
  );
}

// --- КАРТОЧКА С АНИМАЦИЕЙ СКРОЛЛА ---
function AnimatedBookCard({ book, onOpen, onToc, onDownload, onTagClick, onCoverLoaded }: {
  book: Book;
  onOpen: () => void;
  onToc: () => void;
  onDownload: (e: React.MouseEvent) => void;
  onTagClick: (type: "cat" | "gen", value: string) => void;
  onCoverLoaded?: (id: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleCoverLoad = useCallback(() => {
    onCoverLoaded?.(book.id);
  }, [onCoverLoaded, book.id]);

  const fileUrl = getPdfUrl(book);
  const coverUrl = getCoverUrl(book); // ИСПОЛЬЗУЕМ НОВУЮ ФУНКЦИЮ
  const rackName = RACK_NAMES[book.rack || ""] || "—";
  const hasToc = !!(book.toc && book.toc.length > 0);
  const hasCover = Boolean(fileUrl || coverUrl);

  return (
    <article className={`book-card ${isVisible ? "visible" : ""}`} ref={ref}>
      <div className="book-meta">
        {(book.categories && book.categories.length > 0) ? (
          book.categories.map((c) => (
            <span key={c} className="meta-tag" onClick={(e) => { e.stopPropagation(); onTagClick("cat", c); }}>
              {c}
            </span>
          ))
        ) : (
          <span className="meta-tag">Без категории</span>
        )}
        {book.genres && book.genres.length > 0 && (
          book.genres.map((g) => (
            <span key={g} className="meta-tag" onClick={(e) => { e.stopPropagation(); onTagClick("gen", g); }}>
              {g}
            </span>
          ))
        )}
      </div>

      {hasCover && (
        <PdfCover
          src={fileUrl}
          coverUrl={coverUrl} // ПЕРЕДАЕМ НОВУЮ ССЫЛКУ
          alt={`Обложка книги «${book.title}»`}
          onLoad={handleCoverLoad}
        />
      )}

      <div className="book-info">
        <h2>
          <button className="title-btn" onClick={onOpen} type="button">
            {book.title}
          </button>
        </h2>

        <div className="book-meta-grid">
          {book.authors.length > 0 && (<p><strong>Автор</strong>{book.authors.join(", ")}</p>)}
          {book.year && (<p><strong>Год издания</strong>{book.year}</p>)}
          {book.publisher && (<p><strong>Издательство</strong>{book.publisher}</p>)}
          {(book.rack || book.shelf) && (
            <p><strong>Место хранения</strong>{rackName}, полка № {book.shelf || "—"}</p>
          )}
        </div>

        <div className="card-actions">
          <button className="secondary" onClick={onOpen}>Подробнее</button>
          {hasToc && <button className="secondary" onClick={onToc}>Оглавление</button>}
          {fileUrl && (
            <a href={fileUrl} target="_blank" rel="noreferrer" onClick={onDownload}>
              Скачать PDF
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// --- МОДАЛЬНОЕ ОКНО ОГЛАВЛЕНИЯ ---
function TocModal({ book, onClose }: { book: Book; onClose: () => void }) {
  const toc = book.toc || [];
  const pdfUrl = getPdfUrl(book);

  return (
    <div className="modal-backdrop toc-backdrop" onClick={onClose} role="presentation">
      <section
        className="modal toc-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Оглавление книги"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
          <h2 style={{ textAlign: "left" }}>Оглавление</h2>
          <button className="secondary" onClick={onClose}>Закрыть</button>
        </div>
        <p className="muted" style={{ marginTop: 0, marginBottom: 16 }}>
          {book.title}
        </p>

        {toc.length === 0 ? (
          <p>У этой книги пока нет оглавления.</p>
        ) : (
          <ol className="toc-list">
            {toc.map((item, i) => {
              const href = pdfUrl ? `${pdfUrl}#page=${item.page + 2}` : undefined;
              return (
                <li key={i}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                  ) : (
                    <span className="toc-title">{item.title}</span>
                  )}
                  <span className="toc-page">{item.page}</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}

// --- ПРИЛОЖЕНИЕ ---
export default function App() {
  const books = useMemo(() => {
    return (seedBooks as any[])
      .map((b: any) => normalizeBook(b))
      .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
  }, []);

  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [yearRange, setYearRange] = useState<[number, number] | null>(null);
  const [filterAuthor, setFilterAuthor] = useState("");
  const [filterPublisher, setFilterPublisher] = useState("");
  const [filterRack, setFilterRack] = useState("");
  const [filterShelf, setFilterShelf] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [tocBook, setTocBook] = useState<Book | null>(null);

  const [visibleCount, setVisibleCount] = useState(20);
  const [currentPage, setCurrentPage] = useState<"catalog" | "about" | "catalog-download">("catalog");

  const [fullTextEnabled, setFullTextEnabled] = useState(false);
  const [searchIndex, setSearchIndex] = useState<MiniSearch | null>(null);
  const [indexLoading, setIndexLoading] = useState(false);
  const [indexProgress, setIndexProgress] = useState(0);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    const t = saved === "dark" ? "dark" : "light";
    if (typeof document !== "undefined") document.documentElement.setAttribute("data-theme", t);
    return t;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- ЗАГРУЗОЧНЫЙ ЭКРАН ---
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [loadingStage, setLoadingStage] = useState(0); // 0 — текст, 1 — уезжает, 2 — исчезает
  const [loadedCoverIds, setLoadedCoverIds] = useState<Set<string>>(() => new Set());
  const [hasStartedExit, setHasStartedExit] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Учитываем уникальные обложки (повторные вызовы игнорируются)
  const handleCoverLoaded = useCallback((bookId: string) => {
    setLoadedCoverIds(prev => {
      if (prev.has(bookId)) return prev;
      const next = new Set(prev);
      next.add(bookId);
      return next;
    });
  }, []);

  // Триггер выхода: минимум 3 обложки загружены И шрифты готовы
  useEffect(() => {
    if (!isAppLoading || hasStartedExit) return;
    if (loadedCoverIds.size >= 3 && fontsReady) {
      setHasStartedExit(true);
    }
  }, [loadedCoverIds, fontsReady, isAppLoading, hasStartedExit]);

  // Страховка: 5 секунд с момента монтирования
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setHasStartedExit(true);
    }, 5000);
    return () => clearTimeout(fallbackTimer);
  }, []);

  // Сама анимация выхода, запускается ровно один раз
  useEffect(() => {
    if (!hasStartedExit) return;
    const t1 = setTimeout(() => setLoadingStage(1), 400);
    const t2 = setTimeout(() => setLoadingStage(2), 1000);
    const t3 = setTimeout(() => setIsAppLoading(false), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [hasStartedExit]);

  // Загрузка шрифтов до отображения сайта
  useEffect(() => {
    let cancelled = false;

    const fontSpecs = [
      '400 8rem "RMSSans"',
      '700 2rem "Header"',
      '400 1rem "Body"',
    ];

    Promise.all(fontSpecs.map((spec) => document.fonts.load(spec)))
      .catch(() => { /* игнорируем — fallback сработает сам */ })
      .finally(() => {
        if (!cancelled) setFontsReady(true);
      });

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    setVisibleCount(20);
  }, [query, selectedCategories, selectedGenres, yearRange, filterAuthor, filterPublisher, filterRack, filterShelf, fullTextEnabled]);

  const filterableBooks = useMemo(() => books.filter((book: Book) => book.published !== false), [books]);

  const yearBounds = useMemo(() => {
    const years = filterableBooks.map((book: Book) => book.year)
      .filter((year): year is number => typeof year === "number");
    if (years.length === 0) return null;
    return { min: Math.min(...years), max: Math.max(...years) };
  }, [filterableBooks]);

  const activeFilterCount =
    (selectedCategories.length > 0 ? 1 : 0) +
    (selectedGenres.length > 0 ? 1 : 0) +
    (yearRange ? 1 : 0) +
    (filterAuthor.trim() ? 1 : 0) +
    (filterPublisher.trim() ? 1 : 0) +
    (filterRack ? 1 : 0) +
    (filterShelf ? 1 : 0);

  const handleToggleFullText = async () => {
    const nextState = !fullTextEnabled;
    setFullTextEnabled(nextState);

    if (nextState && !searchIndex && !indexLoading) {
      setIndexLoading(true);
      setIndexProgress(0);
      try {
        const response = await fetch("https://storage.yandexcloud.net/bazhov-library-files/search/index.json.gz");
        if (!response.ok) throw new Error("Ошибка загрузки индекса");

        const contentLength = response.headers.get("Content-Length");
        const total = contentLength ? parseInt(contentLength, 10) : 0;

        const reader = response.body?.getReader();
        let loaded = 0;
        const chunks: Uint8Array[] = [];

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value);
              loaded += value.length;
              if (total) setIndexProgress(Math.round((loaded / total) * 100));
            }
          }
        }

        const compressedData = new Uint8Array(loaded);
        let offset = 0;
        for (const chunk of chunks) {
          compressedData.set(chunk, offset);
          offset += chunk.length;
        }

        setIndexProgress(100);

        const ds = new DecompressionStream("gzip");
        const decompressedStream = new Blob([compressedData]).stream().pipeThrough(ds);
        const jsonString = await new Response(decompressedStream).text();

        const index = MiniSearch.loadJSON(jsonString, {
          fields: ["text"],
          storeFields: ["text"],
          searchOptions: { boost: { text: 2 }, fuzzy: 0.2, prefix: true, combineWith: "AND" }
        });
        setSearchIndex(index);
      } catch (e) {
        console.error("Ошибка загрузки поискового индекса:", e);
        setFullTextEnabled(false);
      } finally {
        setIndexLoading(false);
      }
    }
  };

  const visibleBooks = useMemo(() => {
    return books.filter((book: Book) => {
      if (book.published === false) return false;

      if (query.trim()) {
        if (fullTextEnabled && searchIndex) {
          const textResults = searchIndex.search(query);
          const validIds = textResults.map(r => r.id);
          if (!validIds.includes(book.id)) return false;
        } else {
          if (!matchesSearch(book, query)) return false;
        }
      }

      if (selectedGenres.length > 0 || selectedCategories.length > 0) {
        const categoryGenres = selectedCategories.flatMap(catName => {
          const cat = RUBRICATOR.find(c => c.name === catName);
          return cat ? cat.genres : [];
        });
        const allTargetGenres = [...new Set([...selectedGenres, ...categoryGenres])];
        const matchesGenre = allTargetGenres.length > 0 && allTargetGenres.some(g => (book.genres || []).includes(g));
        const matchesCategory = selectedCategories.length > 0 && selectedCategories.some(c => (book.categories || []).includes(c));
        if (!matchesGenre && !matchesCategory) return false;
      }

      if (yearRange) {
        if (typeof book.year !== "number" || book.year < yearRange[0] || book.year > yearRange[1]) return false;
      }

      
      if (filterAuthor.trim()) {
        const authorsStr = book.authors.join(" ");
        if (!authorMatchesQuery(authorsStr, filterAuthor)) return false;
      }

      if (filterPublisher.trim()) {
        const pubQuery = filterPublisher.toLocaleLowerCase("ru-RU").trim();
        if (!(book.publisher || "").toLocaleLowerCase("ru-RU").includes(pubQuery)) return false;
      }

      if (filterRack && book.rack !== filterRack) return false;
      if (filterShelf && book.shelf !== filterShelf) return false;

      return true;
    });
  }, [books, query, selectedCategories, selectedGenres, yearRange, filterAuthor, filterPublisher, filterRack, filterShelf, fullTextEnabled, searchIndex]);

  const getRackName = (rack: string | undefined): string => {
    if (!rack) return "—";
    return RACK_NAMES[rack] || `Шкаф №${rack}`;
  };

  const handleTagClick = (type: "cat" | "gen", value: string) => {
    if (type === "cat") {
      if (selectedCategories.length === 1 && selectedCategories[0] === value && selectedGenres.length === 0) {
        setSelectedCategories([]);
      } else {
        setSelectedCategories([value]);
        setSelectedGenres([]);
      }
    } else {
      if (selectedGenres.length === 1 && selectedGenres[0] === value && selectedCategories.length === 0) {
        setSelectedGenres([]);
      } else {
        setSelectedGenres([value]);
        setSelectedCategories([]);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRandomBook = () => {
    if (filterableBooks.length === 0) return;
    const randomBook = filterableBooks[Math.floor(Math.random() * filterableBooks.length)];
    setCurrentPage("catalog");
    setSelectedBook(randomBook);
    window.scrollTo(0, 0);
  };

  const handleDownloadPdf = async (book: Book, e: React.MouseEvent) => {
    e.preventDefault();
    const url = getPdfUrl(book);
    if (!url) return;

    if (!url.startsWith("http")) {
      window.open(url, "_blank");
      return;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();

      const title = sanitizeFilename(book.title || book.id);
      const filename = `${title}.pdf`;

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("[Download] Ошибка:", err);
      window.open(url, "_blank");
    }
  };

  const handleDownloadCsv = () => {
    const headers = [
      "ID", "Название", "Автор", "Год", "Издательство", "Категории",
      "Жанры", "Аннотация", "Шкаф", "Полка", "Инвентарный номер", "Ссылка на PDF",
    ];
    const rows = books
      .filter((b: Book) => b.published !== false)
      .map((b: Book) => [
      b.id, b.title, b.authors.join("; "), b.year ?? "",
      b.publisher ?? "", (b.categories || []).join("; "), (b.genres ?? []).join("; "),
      b.annotation ?? "", getRackName(b.rack), b.shelf ?? "",
      b.inventoryNumber ?? "", getPdfUrl(b),
    ]);

    const escapeCsv = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bazhov-library-catalog-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

  return (
    <>
      {isAppLoading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#31563f",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999999,
            opacity: loadingStage === 2 ? 0 : 1,
            transition: "opacity 0.6s ease-in-out",
            pointerEvents: loadingStage === 2 ? "none" : "all"
          }}
        >
          <h1
            className="loading-text"
            style={{
              transform: loadingStage >= 1 ? "translateY(-200px)" : "translateY(0)",
              opacity: loadingStage >= 1 ? 0 : 1,
              transition: "transform 0.6s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.6s ease"
            }}
            >
            Загрузка
            <span className="loading-dot">.</span>
            <span className="loading-dot">.</span>
            <span className="loading-dot loading-dot--blink">.</span>
          </h1>
        </div>
      )}

      <main className={`app ${isAppLoading ? "is-loading" : ""}`}>
        <style>{`
          
          @font-face {
            font-family: "RMSSans";
            src: url("${import.meta.env.BASE_URL}fonts/RMSSans.otf") format("opentype");
            font-weight: normal;
            font-style: normal;
            font-display: block;
          }
          @font-face {
            font-family: "Header";
            src: url("${import.meta.env.BASE_URL}fonts/Gros_Ventre_Bold.ttf") format("truetype"); 
            font-weight: 700;
            font-style: normal;
            font-display: swap;
          }
          @font-face {
            font-family: "Body";
            src: url("${import.meta.env.BASE_URL}fonts/OnestRegular.ttf") format("truetype");
            font-weight: 400; 
            font-style: normal;
            font-display: swap;
          }
          :root, [data-theme="light"] {
            --color-green: #31563f; --color-green-dark: #254531; --color-green-light: #f0f3ef;
            --color-bg: #f6f5f1; --color-surface: #ffffff; --color-text: #252b25;
            --color-muted: #62675f; --color-border: #e6e3da; --color-danger: #9d3535;
            --color-warning: #8a5b00; --color-error: #a12f2f;
            --color-header-bg: #31563f;
            --color-header-text: #ffffff;
            --font-display: "Header", serif;
            --font-body: "Body", serif;
            transition: background-color 0.3s ease, color 0.3s ease;
          }
          [data-theme="dark"] {
            --color-green: #8cbfa3; 
            --color-green-dark: #4a7a5e; 
            --color-green-light: #2a3a30; 
            --color-bg: #1e1e1e; --color-surface: #2a2826; --color-text: #edece8;
            --color-muted: #a8a5a0; --color-border: #3a3836; --color-danger: #d35f5f;
            --color-warning: #e0a04a; --color-error: #e78080;
            --color-header-bg: #1a2b20;
            --color-header-text: #edece8;
          }
          * { box-sizing: border-box; }
          body { 
            margin: 0; 
            background: var(--color-bg); 
            color: var(--color-text); 
            font-family: var(--font-body); 
            font-size: 18px; 
            line-height: 1.6; 
            -webkit-font-smoothing: antialiased; 
            transition: background-color 0.3s ease, color 0.3s ease;
          }
          
          .loading-text {
            font-family: "RMSSans";
            font-size: 8rem;
            color: #ffffff;
            margin: 0;
          }

          .loading-dot {
            display: inline-block;
            margin-left: 0.02em;
          }

          .loading-dot--blink {
            animation: loadingDotBlink 1s steps(1, end) infinite;
          }

          @keyframes loadingDotBlink {
            0%, 50%   { opacity: 1; }
            50.01%, 100% { opacity: 0; }
          }

          .app { 
            width: 100%; 
            max-width: 1600px; 
            margin: 0 auto; 
            padding: 0 40px 80px; 
            display: flex; 
            flex-direction: column; 
            min-height: 100vh;
            opacity: 1;
            transition: opacity 0.8s ease-out;
          }
          .app.is-loading { opacity: 0; }
          
          .topbar { 
            display: flex; 
            align-items: center; 
            background: var(--color-header-bg); 
            color: var(--color-header-text); 
            padding: 0 40px; 
            height: 70px;
            margin: 0 -40px 40px; 
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            transition: background 0.3s;
          }
          
          .menu-link {
            color: var(--color-header-text);
            text-decoration: none;
            font-size: 1.2rem;
            font-family: "Header";
            font-weight: 500;
            cursor: pointer;
            opacity: 0.8;
            transition: opacity 0.2s;
            margin-left: 24px;
            white-space: nowrap;
            display: inline-flex;
            align-items: center;
            height: 100%; 
            line-height: 1; 
            padding-top: 8px; 
          }
          .menu-link:hover { opacity: 1; }

          .brand-title {
            font-family: "RMSSans", serif; 
            font-size: 2.8rem; 
            font-weight: 700;
            margin: 0 40px;
            color: var(--color-header-text);
            cursor: pointer;
            flex: 1;
            display: flex;
            align-items: center; 
            height: 100%; 
            white-space: nowrap;
            transform: translateY(5px);
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .title-mobile { display: none; }

          .theme-toggle-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            transition: background 0.2s;
          }
          .theme-toggle-wrap:hover { background: rgba(255, 255, 255, 0.2); }
          .theme-icon { width: 22px; height: 22px; fill: var(--color-header-text); }

          .panel { padding: 24px; margin: 0 0 32px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 6px; }
          .page-title { font-family: var(--font-display); font-size: 2.5rem; font-weight: 700; color: var(--color-green); margin: 0 0 20px; }
          .page-content p { font-size: 1.1rem; line-height: 1.7; color: var(--color-text); margin: 0 0 16px; max-width: 800px; }
          
          .search-area { margin-bottom: 40px; }
          .search-line { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
          .search-input-inner { width: 100%; min-height: 52px; padding: 0 12px 0 20px; border: none; background: transparent; color: var(--color-text); font-size: 1rem; font-family: var(--font-body); outline: none; }
          .search-input-inner::placeholder { color: var(--color-muted); }
          .search-input-inner::-webkit-search-cancel-button { -webkit-appearance: none; }
          .filters-button { padding: 0 22px; min-height: 56px; border: 1.5px solid var(--color-green); border-radius: 6px; background: transparent; color: var(--color-green); font-family: var(--font-body); font-weight: 500; font-size: 0.95rem; white-space: nowrap; transition: background 0.15s, color 0.15s; flex-shrink: 0; }
          .filters-button:hover, .filters-button.active { background: var(--color-green); color: #fff !important; }
          
          .filters-panel { margin-top: 16px; padding: 24px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 6px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
          .filter-section h3 { margin: 0 0 12px; font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; color: var(--color-green); }
          .filter-input { width: 100%; padding: 10px 14px; border: 1.5px solid var(--color-border); border-radius: 6px; background: var(--color-surface); color: var(--color-text); font-size: 0.95rem; outline: none; }
          .filter-input:focus { border-color: var(--color-green); }
          .year-values { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.9rem; color: var(--color-muted); font-variant-numeric: tabular-nums; }
          .year-slider-wrap { padding: 8px 4px; }
          .rc-slider-rail { background: var(--color-border) !important; height: 4px; }
          .rc-slider-track { background: var(--color-green) !important; height: 4px; }
          .rc-slider-handle { width: 18px !important; height: 18px !important; margin-top: -7px !important; border: 2px solid var(--color-green) !important; background: #fff !important; opacity: 1 !important; }
          
          .storage-selects { display: flex; gap: 10px; }
          .storage-selects select {
            flex: 1;
            padding: 12px 14px;
            min-height: 48px;
            font-size: 1rem;
            font-family: var(--font-body);
            border: 1.5px solid var(--color-border);
            border-radius: 6px;
            background: var(--color-surface);
            color: var(--color-text);
            outline: none;
          }
          .storage-selects select:focus { border-color: var(--color-green); }

          .filter-actions { grid-column: 1 / -1; display: flex; gap: 10px; flex-wrap: wrap; padding-top: 16px; border-top: 1px solid var(--color-border); }
          
          button { border: 0; border-radius: 6px; padding: 10px 18px; background: var(--color-green); color: #fff; font-weight: 500; font-size: 0.95rem; transition: background 0.15s, color 0.15s; }
          button:hover { background: var(--color-green-dark); color: #fff !important; }
          button.secondary { color: var(--color-green); background: transparent; border: 1px solid var(--color-green); }
          button.secondary:hover { background: var(--color-green); color: #fff !important; }

          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
          
          .book-card { 
            padding: 24px; 
            background: var(--color-surface); 
            border: 1px solid var(--color-border); 
            border-radius: 6px; 
            display: grid; 
            grid-template-columns: 120px 1fr; 
            gap: 16px 24px; 
            align-items: start; 
            box-shadow: 0 2px 12px rgba(0,0,0,0.03);
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
          }
          .book-card.visible { opacity: 1; transform: translateY(0); }
          .book-card:hover { box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08); transform: translateY(-2px); }

          .book-meta {
            grid-column: 1 / -1;
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-bottom: 4px;
          }
          .meta-tag {
            background: var(--color-bg);
            color: var(--color-green);
            border: 1px solid var(--color-border);
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s, color 0.15s;
          }
          .meta-tag:hover {
            background: var(--color-green);
            color: #fff;
          }

          .cover-wrap { grid-column: 1; grid-row: 2; width: 120px; aspect-ratio: 3 / 4; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 4px; overflow: hidden; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06); }
          .cover-image { width: 100%; height: 100%; object-fit: cover; display: block; }
          .cover-placeholder { font-size: 0.8rem; text-align: center; padding: 8px; line-height: 1.4; }
          
          .book-info { grid-column: 2; grid-row: 2; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; text-align: left; gap: 10px; }
          
          .book-meta-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px 16px;
            width: 100%;
          }
          .book-meta-grid p { margin: 0; }

          .book-info > h2 { margin: 0 0 4px; font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; line-height: 1.25; color: var(--color-green); }
          .title-btn { cursor: pointer; background: transparent !important; border: none !important; padding: 0 !important; margin: 0 !important; color: inherit !important; font: inherit !important; text-align: left; }
          .title-btn:hover { background: transparent !important; color: var(--color-green-dark) !important; }
          .book-info p { margin: 0; font-size: 1.025rem; line-height: 1.4; color: var(--color-text); }
          .book-info p strong { display: block; font-weight: 600; color: var(--color-muted); font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2px; }
          
          .card-actions { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; margin-top: auto; padding-top: 12px; border-top: 1px solid var(--color-border); width: 100%; }
          .card-actions button, .card-actions a { padding: 6px 12px; font-size: 0.85rem; display: inline-flex; align-items: center; border-radius: 4px; }
          .card-actions a { color: var(--color-green); border: 1px solid var(--color-green); text-decoration: none; transition: background 0.15s; }
          .card-actions a:hover { background: var(--color-green); color: #fff !important; }

          .load-more-container { display: flex; justify-content: center; margin-top: 40px; margin-bottom: 16px; }
          .load-more-container button { padding: 12px 32px; font-size: 1rem; min-width: 200px; }

          .modal-backdrop { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px); }
          .toc-backdrop { z-index: 110; }
          .modal { width: min(720px, 100%); max-height: 90vh; overflow: auto; padding: 32px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3); text-align: center; }
          .toc-modal { width: min(640px, 100%); text-align: left; }
          
          .modal-header { padding-bottom: 14px; margin-bottom: 20px; border-bottom: 1px solid var(--color-border); text-align: center; }
          .modal h2 { margin: 0; font-family: var(--font-display); font-size: 2rem; font-weight: 700; color: var(--color-green); }
          
          .modal-book-layout { display: grid; grid-template-columns: 160px 1fr; gap: 24px; margin-bottom: 20px; align-items: start; text-align: left; }
          .modal-cover { width: 160px; aspect-ratio: 3 / 4; border-radius: 4px; overflow: hidden; border: 1px solid var(--color-border); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); }
          .modal-cover .cover-wrap { width: 100%; height: 100%; grid-column: auto; grid-row: auto; box-shadow: none; border: none; border-radius: 0; }
          
          .modal-book-main p { margin: 0 0 10px; font-size: 0.95rem; line-height: 1.55; color: var(--color-text); }
          .modal-book-main p strong { font-weight: 700; color: var(--color-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; margin-right: 6px; }
          
          .modal p { margin: 0 0 10px; font-size: 1rem; line-height: 1.6; color: var(--color-text); }
          .modal p strong { font-weight: 700; color: var(--color-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; margin-right: 6px; }
          
          .modal a { color: var(--color-green); font-weight: 500; text-decoration: none; border-bottom: 1px solid var(--color-green); }
          
          .toc-list { list-style: none; padding: 0; margin: 0; counter-reset: toc; text-align: left; }
          .toc-list li { display: flex; align-items: baseline; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--color-border); font-size: 0.95rem; }
          .toc-list li:last-child { border-bottom: none; }
          .toc-list a, .toc-list .toc-title { flex: 1; min-width: 0; color: var(--color-text); text-decoration: none; }
          .toc-list a { color: var(--color-green); }
          .toc-list a:hover { text-decoration: underline; }
          .toc-page { color: var(--color-muted); font-variant-numeric: tabular-nums; flex-shrink: 0; font-size: 0.9rem; }

          .switch { position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0; }
          .switch input { opacity: 0; width: 0; height: 0; }
          .slider-round { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; border-radius: 24px; }
          .slider-round:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; }
          input:checked + .slider-round { background-color: var(--color-green); }
          input:checked + .slider-round:before { transform: translateX(20px); }
          input:disabled + .slider-round { opacity: 0.6; cursor: not-allowed; }

          .site-footer { margin-top: auto; padding-top: 60px; padding-bottom: 40px; border-top: 1px solid var(--color-border); display: flex; flex-direction: column; align-items: center; gap: 24px; }
          .footer-logos { 
            display: flex; 
            flex-wrap: wrap; 
            justify-content: center; 
            align-items: center; 
            gap: 40px; 
          }

          .footer-logo {
            height: 60px;
            width: auto;
            object-fit: contain;
            opacity: 0.8;
            transition: opacity 0.2s;
          }

          .footer-logo:hover {
            opacity: 1;
          }
          .footer-copyright { margin: 0; font-size: 0.85rem; color: var(--color-muted); text-align: center; }

          .mobile-only { display: none; }
          
          .burger-btn {
            background: transparent;
            color: var(--color-header-text);
            border: none;
            font-size: 1.8rem;
            cursor: pointer;
            padding: 0 8px;
          }

          .menu-backdrop {
            position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); z-index: 1000;
            backdrop-filter: blur(2px);
          }

          .side-menu {
            position: fixed; top: 0; right: 0; bottom: 0; width: 280px; max-width: 80vw;
            background: var(--color-surface); z-index: 1001; padding: 24px;
            display: flex; flex-direction: column; gap: 8px;
            box-shadow: -4px 0 24px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease-out;
          }

          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }

          .menu-close {
            align-self: flex-end; background: transparent; color: var(--color-text);
            border: none; font-size: 1.8rem; padding: 0; margin-bottom: 12px; cursor: pointer;
          }

          .menu-item {
            background: transparent; color: var(--color-text);
            border: none; text-align: left; padding: 12px 0;
            font-size: 1.1rem; font-family: var(--font-body); font-weight: 500;
            cursor: pointer; border-bottom: 1px solid var(--color-border);
          }

          @media (max-width: 900px) {
            .loading-text {
              font-size: 4rem;
            }

            .grid { grid-template-columns: 1fr; }
            
            .topbar { 
              flex-wrap: nowrap;
              height: 60px;
              padding: 0 16px; 
              gap: 0; 
              justify-content: space-between;
              margin: 0 -16px 20px;
            }
            
            .theme-toggle-wrap { order: 1; margin: 0; }
            .theme-icon { width: 20px; height: 20px; }
            
            .brand-title { 
              order: 2; 
              flex: 1; 
              text-align: center; 
              font-size: 1.1rem;
              margin: 0;
              padding: 0 8px;
              transform: translateY(1px);
            }

            .title-desktop { display: none; }
            .title-mobile { display: inline; }
            
            .desktop-menu { display: none !important; }
            .mobile-only { display: block; order: 3; margin: 0; }
          }

          @media (max-width: 700px) {
            .app { padding: 0 16px 60px; }
            
            .search-line { flex-direction: column; align-items: stretch; gap: 12px; }
            .search-input-wrapper { width: 100% !important; flex: none !important; }
            .filters-button { width: 100%; }

            .book-card { grid-template-columns: 1fr; gap: 16px; padding: 20px; }
            .cover-wrap { grid-column: 1; grid-row: auto; justify-self: center; width: 140px; }
            .book-info { grid-column: 1; grid-row: auto; width: 100%; }
            .book-meta-grid { grid-template-columns: 1fr; }
            
            .filters-panel { padding: 20px; grid-template-columns: 1fr; }
            .modal { padding: 24px; }
            .modal-book-layout { grid-template-columns: 1fr; gap: 16px; }
            .modal-cover { width: 140px; justify-self: center; }
            .footer-logo {
              height: 40px;
            }
          }
        `}</style>

        <header className="topbar">
          <div className="theme-toggle-wrap" onClick={toggleTheme} title="Переключить тему">
            {theme === "light" ? (
              <svg className="theme-icon" viewBox="0 0 24 24">
                <path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-2a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM3.515 4.929l1.414-1.414L7.05 5.636 5.636 7.05 3.515 4.93zM16.95 18.364l1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zm2.121-14.85l1.414 1.414-2.121 2.121-1.414-1.414 2.121-2.121zM5.636 16.95l1.414 1.414-2.121 2.121-1.414-1.414 2.121-2.121zM23 11v2h-3v-2h3zM4 11v2H1v-2h3z"/>
              </svg>
            ) : (
              <svg className="theme-icon" viewBox="0 0 24 24">
                <path d="M10 7a7 7 0 0 0 12 4.9v.1c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2h.1A6.979 6.979 0 0 0 10 7zm-6 5a8 8 0 0 0 15.062 3.762A9 9 0 0 1 8.238 4.938 7.999 7.999 0 0 0 4 12z"/>
              </svg>
            )}
          </div>

          <h1 className="brand-title" onClick={() => { setCurrentPage("catalog"); window.scrollTo(0,0); }}>
            <span className="title-desktop">Электронная библиотека Павла Петровича Бажова</span>
            <span className="title-mobile">Электронная библиотека П. П. Бажова</span>
          </h1>

          <div className="menu-links-wrap desktop-menu">
            <span className="menu-link" onClick={() => { setCurrentPage("catalog-download"); window.scrollTo(0,0); }}>Каталог</span>
            <span className="menu-link" onClick={() => { setCurrentPage("about"); window.scrollTo(0,0); }}>О проекте</span>
            <span className="menu-link" onClick={handleRandomBook}>Случайная</span>
          </div>

          <button className="burger-btn mobile-only" onClick={() => setMobileMenuOpen(true)}>
            ☰
          </button>
        </header>

        {mobileMenuOpen && (
          <>
            <div className="menu-backdrop" onClick={() => setMobileMenuOpen(false)} />
            <nav className="side-menu">
              <button className="menu-close" onClick={() => setMobileMenuOpen(false)}>×</button>
              <button className="menu-item" onClick={() => { setCurrentPage("catalog"); setMobileMenuOpen(false); window.scrollTo(0,0); }}>Каталог</button>
              <button className="menu-item" onClick={() => { setCurrentPage("about"); setMobileMenuOpen(false); window.scrollTo(0,0); }}>О проекте</button>
              <button className="menu-item" onClick={() => { handleRandomBook(); setMobileMenuOpen(false); }}>Случайная</button>
            </nav>
          </>
        )}

        <div style={{ flex: 1 }}>
          {currentPage === "about" && (
            <section className="panel">
              <h1 className="page-title">О проекте</h1>
              <div className="page-content" style={{ textAlign: "justify" }}>
                <p>Электронная библиотека Павла Петровича Бажова — первый ресурс, публикующий в открытом доступе полную личную библиотеку П. П. Бажова. 
                  В коллекции Бажова насчитывается более 2000 книг: от классиков и современников художественной литературы до справочников по алгебре и сборников законодательных директив. Коллекция будет полезна как исследователям личности и творчества писателя, так и студентам, преподавателям и всем интересующимся культурой и литературой Урала. 
                </p>
                <p> Сайт создан студентами 4 курса направления «Фундаментальная и прикладная лингвистика» в рамках выполнения проекта по цифровым методам в доме-музее П. П. Бажова. В библиотеке реализован умный поиск с возможностью поиска по тексту внутри книг. Есть возможность поиска с подключением фильтров: местоположение книги в музее, по автору, по годам, по категориям и жанрам.
                   Все книги обладают распознаным текстовым слоем (без редактуры человека, могут быть единичные ошибки распознавания). 
                </p>
              </div>
            </section>
          )}

          {currentPage === "catalog-download" && (
            <section className="panel">
              <h1 className="page-title">Скачать каталог</h1>
              <div className="page-content">
                <p>Количество книг в базе: <strong>{books.filter((b: Book) => b.published !== false).length}</strong></p>
                <p>Последнее обновление: <strong>{formattedDate}</strong></p>
                <div style={{ marginTop: 32 }}>
                  <button className="btn-primary" style={{ fontSize: "1.1rem", padding: "14px 28px" }} onClick={handleDownloadCsv}>
                    Загрузить каталог в формате CSV
                  </button>
                </div>
              </div>
            </section>
          )}

          {currentPage === "catalog" && (
            <>
              <section className="search-area" aria-label="Поиск и фильтры">
                <div className="search-line">
                  <div className="search-input-wrapper" style={{ 
                    display: "flex", alignItems: "center", flex: "1 1 320px", 
                    background: "var(--color-surface)", border: "1.5px solid var(--color-border)", 
                    borderRadius: "6px", paddingRight: "12px", transition: "border-color 0.15s, box-shadow 0.15s"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-green)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgb(49 86 63 / 20%)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  >
                    <input
                      className="search-input-inner"
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={fullTextEnabled ? "Поиск по тексту..." : "Поиск по каталогу..."}
                      aria-label="Поиск по каталогу"
                    />
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                      <label className="switch" style={{ margin: 0 }}>
                        <input 
                          type="checkbox" 
                          checked={fullTextEnabled} 
                          onChange={handleToggleFullText} 
                          disabled={indexLoading}
                        />
                        <span className="slider-round"></span>
                      </label>
                      <span style={{ fontSize: "0.85rem", color: "var(--color-muted)", whiteSpace: "nowrap", userSelect: "none" }}>
                        {indexLoading ? `${indexProgress}%` : "Текст"}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`filters-button ${activeFilterCount > 0 ? "active" : ""}`}
                    onClick={() => setFiltersOpen((open) => !open)}
                  >
                    Фильтры
                    {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                    <span aria-hidden="true" style={{ marginLeft: 6 }}>{filtersOpen ? "▲" : "▼"}</span>
                  </button>
                </div>

                {filtersOpen && (
                  <div className="filters-panel">
                    <div className="filter-section" style={{ gridColumn: "1 / -1" }}>
                      <h3>Рубрикатор</h3>
                      <RubricatorSelector
                        selectedCategories={selectedCategories}
                        selectedGenres={selectedGenres}
                        onChange={(cats, gens) => {
                          setSelectedCategories(cats);
                          setSelectedGenres(gens);
                        }}
                      />
                    </div>

                    {yearBounds && (
                      <div className="filter-section">
                        <h3>Год издания</h3>
                        <div className="year-values">
                          <span>От: {yearRange?.[0] ?? yearBounds.min}</span>
                          <span>До: {yearRange?.[1] ?? yearBounds.max}</span>
                        </div>
                        <div className="year-slider-wrap">
                          <Slider
                            range
                            min={yearBounds.min}
                            max={yearBounds.max}
                            value={yearRange ?? [yearBounds.min, yearBounds.max]}
                            onChange={(value) => {
                              if (Array.isArray(value) && value.length === 2)
                                setYearRange([value[0], value[1]]);
                            }}
                            allowCross={false}
                          />
                        </div>
                      </div>
                    )}

                    <div className="filter-section">
                      <h3>Автор</h3>
                      <input
                        type="text"
                        className="filter-input"
                        placeholder="Фамилия или инициалы..."
                        value={filterAuthor}
                        onChange={(e) => setFilterAuthor(e.target.value)}
                      />
                    </div>

                    <div className="filter-section">
                      <h3>Издательство</h3>
                      <input
                        type="text"
                        className="filter-input"
                        placeholder="Название издательства..."
                        value={filterPublisher}
                        onChange={(e) => setFilterPublisher(e.target.value)}
                      />
                    </div>

                    <div className="filter-section">
                      <h3>Место хранения</h3>
                      <div className="storage-selects">
                        <select
                          value={filterRack}
                          onChange={(e) => { setFilterRack(e.target.value); setFilterShelf(""); }}
                        >
                          <option value="">Все шкафы</option>
                          {Object.keys(RACK_NAMES).map(rackId => (
                            <option key={rackId} value={rackId}>{RACK_NAMES[rackId]}</option>
                          ))}
                        </select>
                        <select
                          value={filterShelf}
                          onChange={(e) => setFilterShelf(e.target.value)}
                          disabled={!filterRack}
                        >
                          <option value="">Все полки</option>
                          {filterRack && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                            <option key={n} value={String(n)}>Полка {n}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="filter-actions">
                      <button type="button" className="secondary" onClick={() => {
                        setSelectedCategories([]);
                        setSelectedGenres([]);
                        setYearRange(null);
                        setFilterAuthor("");
                        setFilterPublisher("");
                        setFilterRack("");
                        setFilterShelf("");
                      }}>
                        Сбросить фильтры
                      </button>
                    </div>
                  </div>
                )}
              </section>

              <p className="muted" style={{ marginBottom: 20 }}>Найдено книг: {visibleBooks.length}</p>

              {visibleBooks.length === 0 ? (
                <section className="panel">По вашему запросу ничего не найдено.</section>
              ) : (
                <>
                  <section className="grid">
                    {visibleBooks.slice(0, visibleCount).map((book: Book) => (
                      <AnimatedBookCard 
                        key={book.id} 
                        book={book} 
                        onOpen={() => setSelectedBook(book)}
                        onToc={() => setTocBook(book)}
                        onDownload={(e) => handleDownloadPdf(book, e)}
                        onTagClick={handleTagClick}
                        onCoverLoaded={handleCoverLoaded}
                      />
                    ))}
                  </section>

                  {visibleCount < visibleBooks.length && (
                    <div className="load-more-container">
                      <button type="button" className="secondary" onClick={() => setVisibleCount((prev) => prev + 20)}>
                        Показать еще
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        <footer className="site-footer">
          <div className="footer-logos">
            <a href="https://ompural.ru" target="_blank" rel="noreferrer" className="footer-logo-link">
              <img src={`${import.meta.env.BASE_URL}logos/logo-museum.png`} alt="Дом-музей П. П. Бажова" className="footer-logo" />
            </a>              
            <a href="https://vk.com/shootingboy" target="_blank" rel="noreferrer" className="footer-logo-link">
              <img src={`${import.meta.env.BASE_URL}logos/logo-partner.png`} alt="Разработчик" className="footer-logo" />
            </a> 
            <a href="https://philology-urgi.urfu.ru" target="_blank" rel="noreferrer" className="footer-logo-link">
              <img src={`${import.meta.env.BASE_URL}logos/logo-university.png`} alt="Университет" className="footer-logo" />
            </a>          
          </div>
          <p className="footer-copyright">© Дом-музей П. П. Бажова, 1966—2026</p>
        </footer>

        {selectedBook && (
          <div className="modal-backdrop" role="presentation" onClick={() => setSelectedBook(null)}>
            <section
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-label="Карточка книги"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <h2 style={{ textAlign: "left" }}>{selectedBook.title}</h2>
                <button className="secondary" onClick={() => setSelectedBook(null)}>Закрыть</button>
              </div>

              <div className="modal-book-layout">
                {(getPdfUrl(selectedBook) || getCoverUrl(selectedBook)) && (
                  <div className="modal-cover">
                    <PdfCover
                      src={getPdfUrl(selectedBook)}
                      coverUrl={getCoverUrl(selectedBook)}
                      alt={`Обложка книги «${selectedBook.title}»`}
                    />
                  </div>
                )}
                <div className="modal-book-main">
                  <p><strong>Автор:</strong> {selectedBook.authors.join(", ") || "—"}</p>
                  <p><strong>Год:</strong> {selectedBook.year ?? "—"}</p>
                  <p><strong>Издательство:</strong> {selectedBook.publisher || "—"}</p>
                  <p><strong>Категории:</strong> {(selectedBook.categories || []).join(", ") || "—"}</p>
                  <p><strong>Жанры:</strong> {selectedBook.genres?.join(", ") || "—"}</p>
                  <p><strong>Место хранения:</strong> {getRackName(selectedBook.rack)}, полка № {selectedBook.shelf || "—"}</p>
                  <p><strong>Инвентарный номер:</strong> {selectedBook.inventoryNumber || "—"}</p>
                </div>
              </div>

              {selectedBook.annotation && selectedBook.annotation.trim() !== "" && (
                <p style={{ textAlign: "justify", marginTop: "16px" }}><strong>Аннотация:</strong> {selectedBook.annotation}</p>
              )}
                
              <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "center" }}>
                {getPdfUrl(selectedBook) && (
                  <a href={getPdfUrl(selectedBook)} target="_blank" rel="noreferrer">Открыть PDF</a>
                )}
                {selectedBook.toc && selectedBook.toc.length > 0 && (
                  <button className="secondary" onClick={() => setTocBook(selectedBook)}>Оглавление</button>
                )}
              </div>
            </section>
          </div>
        )}

        {tocBook && <TocModal book={tocBook} onClose={() => setTocBook(null)} />}
      </main>
    </>
  );
}
