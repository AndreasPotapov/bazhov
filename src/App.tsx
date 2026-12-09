import { useEffect, useMemo, useState } from "react";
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
    id: "book-editions", name: "Книжные издания",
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
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded(prev => prev.includes(cat.id)
                        ? prev.filter(x => x !== cat.id)
                        : [...prev, cat.id]
                      )
                    }
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      width: '20px', padding: 0, fontSize: '12px', color: 'var(--color-muted)'
                    }}
                  >
                    {isExpanded ? "▼" : "►"}
                  </button>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                    onClick={() => toggleCategory(cat.name)}
                  >
                    <input
                      type="checkbox"
                      checked={isCatSelected}
                      onChange={(e) => { e.stopPropagation(); toggleCategory(cat.name); }}
                      style={{ margin: 0, width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-green)' }}>
                      {cat.name}
                    </span>
                  </div>
                </div>
                {isExpanded && (
                  <div style={{ marginLeft: '28px', display: 'grid', gap: '4px', marginTop: '4px' }}>
                    {cat.genres.map(g => (
                      <div
                        key={g}
                        style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '13px' }}
                        onClick={() => toggleGenre(g, cat.name)}
                      >
                        <input
                          type="checkbox"
                          checked={selectedGenres.includes(g)}
                          onChange={(e) => { e.stopPropagation(); toggleGenre(g, cat.name); }}
                          style={{ margin: 0, width: '16px', height: '16px', cursor: 'pointer' }}
                        />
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

  // 1. Собираем "сырой" текст книги (без стемминга) для поиска инициалов
  const rawBookText = [
    book.title,
    ...book.authors,
    book.publisher,
    ...(book.categories || []),
    ...(book.genres || []),
    book.annotation,
    book.inventoryNumber,
    book.year?.toString(),
    book.rack,
    book.shelf,
  ].filter(Boolean).join(" ").toLowerCase();

  // 2. Прямой поиск: разбиваем запрос на слова и проверяем их наличие
  const queryWords = cleanQuery.split(/[^a-zа-яё0-9]+/i).filter(Boolean);
  if (queryWords.length > 0) {
    const rawMatches = queryWords.every(word => rawBookText.includes(word));
    if (rawMatches) return true;
  }

  // 3. Если прямой поиск не сработал — используем стемминг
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
  if (book.pdfUrl && book.pdfUrl.startsWith("http")) return book.pdfUrl;
  if (book.pdfUrl) return `${import.meta.env.BASE_URL}${book.pdfUrl.replace(/^\//, "")}`;
  if (book.pdfPath) {
    if (book.pdfPath.startsWith("http")) return book.pdfPath;
    return `${import.meta.env.BASE_URL}${book.pdfPath.replace(/^\//, "")}`;
  }
  return "";
}

// --- PDF-ОБЛОЖКА ---
const coverCache = new Map<string, string>();

function PdfCover({ src, coverUrl, alt }: { src: string; coverUrl?: string; alt: string }) {
  if (coverUrl) {
    return (
      <div className="cover-wrap">
        <img
          className="cover-image"
          src={coverUrl}
          alt={alt}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    );
  }
  return <PdfRenderCover src={src} alt={alt} />;
}

function PdfRenderCover({ src, alt }: { src: string; alt: string }) {
  const [dataUrl, setDataUrl] = useState<string | null>(() => coverCache.get(src) ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (dataUrl) return;
    let cancelled = false;

    (async () => {
      try {
        const resolved = src.startsWith("http") || src.startsWith("blob:") || src.startsWith("/")
          ? src
          : `${import.meta.env.BASE_URL}${src}`;
        const pdf = await pdfjsLib.getDocument({
          url: resolved,
          wasmUrl: `${import.meta.env.BASE_URL}pdfjs/wasm/`
        }).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas 2D context недоступен");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        const data = canvas.toDataURL("image/jpeg", 0.85);
        coverCache.set(src, data);
        if (!cancelled) setDataUrl(data);
      } catch (e) {
        console.error("[PdfCover] Ошибка:", e);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => { cancelled = true; };
  }, [src, dataUrl]);

  return (
    <div className="cover-wrap">
      {dataUrl ? (
        <img className="cover-image" src={dataUrl} alt={alt} />
      ) : (
        <span
          className="cover-placeholder"
          style={{
            color: failed ? "var(--color-error)" : "var(--color-muted)",
            fontWeight: failed ? 600 : 400,
            fontSize: '0.8rem', textAlign: 'center', padding: '8px', lineHeight: '1.4'
          }}
        >
          {failed ? "Не удалось загрузить обложку" : "Загрузка обложки…"}
        </span>
      )}
    </div>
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
        <div className="topbar">
          <h2>Оглавление</h2>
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
              const href = pdfUrl ? `${pdfUrl}#page=${item.page}` : undefined;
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
  const [visibleCount, setVisibleCount] = useState(5);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<"catalog" | "about" | "download">("catalog");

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

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    setVisibleCount(5);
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
        // Меняем ссылку на .gz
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
        
        // Склеиваем сжатые чанки
        const compressedData = new Uint8Array(loaded);
        let offset = 0;
        for (const chunk of chunks) {
          compressedData.set(chunk, offset);
          offset += chunk.length;
        }

        setIndexProgress(100);
        
        // --- РАСПАКОВКА GZIP ---
        const ds = new DecompressionStream("gzip");
        const decompressedStream = new Blob([compressedData]).stream().pipeThrough(ds);
        const jsonString = await new Response(decompressedStream).text();

        // Загружаем распакованный JSON в MiniSearch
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
        const authorQuery = filterAuthor.toLocaleLowerCase("ru-RU").trim();
        if (!book.authors.some((a: string) => a.toLocaleLowerCase("ru-RU").includes(authorQuery))) return false;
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

  const handleSurprise = () => {
    if (filterableBooks.length === 0) return;
    const randomBook = filterableBooks[Math.floor(Math.random() * filterableBooks.length)];
    setCurrentPage("catalog");
    setSelectedBook(randomBook);
    setMenuOpen(false);
  };

  const handleDownloadPdf = async (book: Book) => {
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
    } catch (e) {
      console.error("[Download] Ошибка:", e);
      window.open(url, "_blank");
    }
  };

  const handleDownloadCsv = () => {
    const headers = [
      "ID", "Название", "Автор", "Год", "Издательство", "Категории",
      "Жанры", "Аннотация", "Шкаф", "Полка", "Инвентарный номер", "Ссылка на PDF",
    ];
    const rows = books.map((b: Book) => [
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

  return (
    <main className="app">
      <style>{`
        @font-face {
          font-family: "Wremena";
          src: url("${import.meta.env.BASE_URL}fonts/Wremena Bold.otf") format("opentype");
          font-weight: 700; font-style: normal; font-display: swap;
        }
        @font-face {
          font-family: "Moniqa";
          src: url("${import.meta.env.BASE_URL}fonts/Moniqa-SemBdCondHeading.otf") format("opentype");
          font-weight: 600; font-style: normal; font-display: swap;
        }
        @font-face {
          font-family: "Cochin";
          src: url("${import.meta.env.BASE_URL}fonts/Cochin.ttc");
          font-weight: 500; font-style: normal; font-display: swap;
        }
        :root, [data-theme="light"] {
          --color-green: #31563f; --color-green-dark: #254531; --color-green-light: #f0f3ef;
          --color-bg: #f6f5f1; --color-surface: #ffffff; --color-text: #252b25;
          --color-muted: #62675f; --color-border: #e6e3da; --color-danger: #9d3535;
          --color-warning: #8a5b00; --color-error: #a12f2f;
          --font-display: "Wremena", Georgia, "Times New Roman", serif;
          --font-body: "Cochin", Georgia, system-ui, -apple-system, serif;
        }
        [data-theme="dark"] {
          --color-green: #31563f; --color-green-dark: #4a7a5e; --color-green-light: #2a3a30;
          --color-bg: #1e1e1e; --color-surface: #2a2826; --color-text: #edece8;
          --color-muted: #a8a5a0; --color-border: #3a3836; --color-danger: #d35f5f;
          --color-warning: #e0a04a; --color-error: #e78080;
        }
        * { box-sizing: border-box; }
        body { margin: 0; background: var(--color-bg); color: var(--color-text); font-family: var(--font-body); font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; transition: background 0.2s, color 0.2s; }
        button, input, select, textarea { font: inherit; }
        button { cursor: pointer; }
        .app { max-width: 1120px; margin: 0 auto; padding: 32px 24px 80px; display: flex; flex-direction: column; min-height: 100vh; }
        .topbar { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; padding-bottom: 20px; margin-bottom: 40px; border-bottom: 2px solid var(--color-green); }
        .brand h1 { margin: 0 0 6px; font-family: var(--font-display); font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 700; letter-spacing: -0.01em; color: var(--color-green); line-height: 1.15; }
        .brand .muted { font-size: 0.95rem; }
        .muted { color: var(--color-muted); }
        .burger-btn { background: transparent; color: var(--color-green); border: 1.5px solid var(--color-green); border-radius: 6px; padding: 8px 12px; font-size: 1.4rem; line-height: 1; min-width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; transition: background 0.15s, color 0.15s; }
        .burger-btn:hover { background: var(--color-green); color: #fff !important; }
        .menu-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); z-index: 100; animation: fadeIn 0.2s ease-out; }
        .side-menu { position: fixed; top: 0; right: 0; bottom: 0; width: 340px; max-width: 90vw; background: var(--color-surface); z-index: 101; padding: 20px 16px; display: flex; flex-direction: column; gap: 4px; box-shadow: -4px 0 24px rgba(0, 0, 0, 0.2); animation: slideIn 0.25s ease-out; }
        .side-menu .menu-close { align-self: flex-end; background: transparent; color: var(--color-text); border: none; font-size: 1.6rem; padding: 4px 10px; line-height: 1; margin-bottom: 12px; border-radius: 4px; }
        .side-menu .menu-close:hover { background: var(--color-bg); }
        .side-menu .menu-item { background: transparent; color: var(--color-text); border: none; text-align: left; padding: 16px 18px; font-size: 1.2rem; border-radius: 6px; font-family: var(--font-display); font-weight: 700; letter-spacing: 0.01em; transition: background 0.15s, color 0.15s; }
        .side-menu .menu-item:hover { background: var(--color-bg); color: var(--color-green); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .panel { padding: 24px; margin: 0 0 32px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 4px; }
        .panel strong { display: block; font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; margin-bottom: 6px; color: var(--color-green); }
        .panel p { margin: 0; }
        .page-title { font-family: var(--font-display); font-size: 2rem; font-weight: 700; color: var(--color-green); margin: 0 0 20px; }
        .page-content p { font-size: 1rem; line-height: 1.7; color: var(--color-text); margin: 0 0 16px; }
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
        .rc-slider-handle:hover, .rc-slider-handle:focus, .rc-slider-handle-dragging { border-color: var(--color-green-dark) !important; box-shadow: 0 0 0 4px rgb(49 86 63 / 25%) !important; }
        .storage-selects { display: flex; gap: 10px; }
        .storage-selects select { flex: 1; padding: 10px 14px; border: 1.5px solid var(--color-border); border-radius: 6px; background: var(--color-surface); color: var(--color-text); outline: none; }
        .storage-selects select:focus { border-color: var(--color-green); }
        .filter-actions { grid-column: 1 / -1; display: flex; gap: 10px; flex-wrap: wrap; padding-top: 16px; border-top: 1px solid var(--color-border); }
        button { border: 0; border-radius: 6px; padding: 10px 18px; background: var(--color-green); color: #fff; font-weight: 500; font-size: 0.95rem; transition: background 0.15s, color 0.15s; }
        button:hover { background: var(--color-green-dark); color: #fff !important; }
        button.secondary { color: var(--color-green); background: transparent; border: 1px solid var(--color-green); }
        button.secondary:hover { background: var(--color-green); color: #fff !important; }
        .grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        .book-card { padding: 24px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 6px; display: grid; grid-template-columns: 140px 1fr; gap: 12px 28px; align-items: start; transition: box-shadow 0.2s, transform 0.2s; }
        .book-card:hover { box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08); transform: translateY(-2px); }
        .tag { grid-column: 2; grid-row: 1; justify-self: start; margin-bottom: 0; display: inline-block; padding: 3px 10px; border-radius: 2px; background: var(--color-bg); color: var(--color-muted); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
        .cover-wrap { grid-column: 1; grid-row: 2; width: 140px; aspect-ratio: 3 / 4; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 4px; overflow: hidden; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06); }
        .cover-image { width: 100%; height: 100%; object-fit: cover; display: block; }
        .cover-placeholder { font-size: 0.8rem; text-align: center; padding: 8px; line-height: 1.4; }
        .book-info { grid-column: 2; grid-row: 2; min-width: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 16px 32px; align-content: start; }
        .book-info > h2, .book-info > .card-actions { grid-column: 1 / -1; }
        .book-info > h2 { margin: 0 0 8px; font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; line-height: 1.25; color: var(--color-green); }
        .title-btn { cursor: pointer; background: transparent !important; border: none !important; padding: 0 !important; margin: 0 !important; color: inherit !important; font: inherit !important; text-align: left; }
        .title-btn:hover { background: transparent !important; color: var(--color-green) !important; }
        .book-info p { margin: 0; font-size: 0.95rem; line-height: 1.5; color: var(--color-text); }
        .book-info p strong { display: block; font-weight: 600; color: var(--color-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
        .card-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; padding-top: 16px; border-top: 1px solid var(--color-border); }
        .card-actions a { display: inline-flex; align-items: center; padding: 8px 16px; color: var(--color-green); border: 1px solid var(--color-green); border-radius: 6px; text-decoration: none; font-size: 0.9rem; font-weight: 500; transition: background 0.15s, color 0.15s; }
        .card-actions a:hover { background: var(--color-green); color: #fff !important; }
        .load-more-container { display: flex; justify-content: center; margin-top: 32px; margin-bottom: 16px; }
        .load-more-container button { padding: 12px 32px; font-size: 1rem; min-width: 200px; }
        .modal-backdrop { position: fixed; inset: 0; z-index: 5; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, 0.5); backdrop-filter: blur(2px); }
        .toc-backdrop { z-index: 10; } /* поверх окна книги */
        .modal { width: min(720px, 100%); max-height: 90vh; overflow: auto; padding: 32px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3); }
        .toc-modal { width: min(640px, 100%); }
        .modal .topbar { padding-bottom: 14px; margin-bottom: 20px; border-bottom: 1px solid var(--color-border); display: flex; align-items: center; justify-content: space-between; }
        .modal h2 { margin: 0; font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--color-green); }
        .modal-book-layout { display: grid; grid-template-columns: 160px 1fr; gap: 24px; margin-bottom: 20px; align-items: start; }
        .modal-cover { width: 160px; aspect-ratio: 3 / 4; border-radius: 4px; overflow: hidden; border: 1px solid var(--color-border); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); }
        .modal-cover .cover-wrap { width: 100%; height: 100%; grid-column: auto; grid-row: auto; box-shadow: none; border: none; border-radius: 0; }
        .modal-book-main p { margin: 0 0 10px; font-size: 0.95rem; line-height: 1.55; color: var(--color-text); }
        .modal-book-main p strong { font-weight: 700; color: var(--color-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; margin-right: 6px; }
        .modal p { margin: 0 0 10px; font-size: 0.95rem; line-height: 1.55; color: var(--color-text); }
        .modal p strong { font-weight: 700; color: var(--color-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; margin-right: 6px; }
        .modal a { color: var(--color-green); font-weight: 500; text-decoration: none; border-bottom: 1px solid var(--color-green); }
        .toc-list { list-style: none; padding: 0; margin: 0; counter-reset: toc; }
        .toc-list li { display: flex; align-items: baseline; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--color-border); font-size: 0.95rem; }
        .toc-list li:last-child { border-bottom: none; }
        .toc-list a, .toc-list .toc-title { flex: 1; min-width: 0; color: var(--color-text); text-decoration: none; }
        .toc-list a { color: var(--color-green); }
        .toc-list a:hover { text-decoration: underline; }
        .toc-page { color: var(--color-muted); font-variant-numeric: tabular-nums; flex-shrink: 0; font-size: 0.9rem; }
        .site-footer { margin-top: auto; padding-top: 60px; padding-bottom: 40px; border-top: 1px solid var(--color-border); display: flex; flex-direction: column; align-items: center; gap: 24px; }
        .footer-logos { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 40px; }
        .logo-placeholder { width: 140px; height: 70px; background: var(--color-surface); border: 1px dashed var(--color-border); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; color: var(--color-muted); text-align: center; padding: 8px; }
        .footer-copyright { margin: 0; font-size: 0.85rem; color: var(--color-muted); text-align: center; }
        
        /* --- ТУМБЛЕР --- */
        .switch { position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider-round { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; border-radius: 24px; }
        .slider-round:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; }
        input:checked + .slider-round { background-color: var(--color-green); }
        input:checked + .slider-round:before { transform: translateX(20px); }
        input:disabled + .slider-round { opacity: 0.6; cursor: not-allowed; }

        @media (max-width: 700px) {
          .app { padding: 20px 16px 60px; }
          .topbar { margin-bottom: 24px; padding-bottom: 16px; }
          .book-card { grid-template-columns: 1fr; gap: 16px; }
          .tag { grid-column: 1; grid-row: auto; }
          .cover-wrap { grid-column: 1; grid-row: auto; justify-self: center; width: 140px; }
          .book-info { grid-column: 1; grid-row: auto; width: 100%; }
          .search-line { flex-direction: row; align-items: stretch; flex-wrap: wrap; gap: 8px; }
          .search-input { flex: 1 1 100%; min-height: 46px; padding: 0 12px; font-size: 0.9rem; }
          .search-input::placeholder { font-size: 0.82rem; }
          .filters-button { min-height: 46px; padding: 0 12px; font-size: 0.82rem; }
          .modal { padding: 24px; }
          .filters-panel { padding: 20px; grid-template-columns: 1fr; }
          .modal-book-layout { grid-template-columns: 1fr; gap: 16px; }
          .modal-cover { width: 140px; justify-self: center; }
          .footer-logos { gap: 20px; }
          .logo-placeholder { width: 100px; height: 50px; font-size: 0.7rem; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          <h1>Электронная библиотека</h1>
          <div className="muted">Книжная коллекция дома-музея П. П. Бажова</div>
        </div>
        <button className="burger-btn" onClick={() => setMenuOpen(true)} aria-label="Открыть меню">☰</button>
      </header>

      {menuOpen && (
        <>
          <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="side-menu" aria-label="Главное меню">
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню">×</button>
            <button className="menu-item" onClick={() => { setCurrentPage("catalog"); setMenuOpen(false); }}>Каталог</button>
            <button className="menu-item" onClick={() => { setCurrentPage("about"); setMenuOpen(false); }}>О проекте</button>
            <button className="menu-item" onClick={() => { setCurrentPage("download"); setMenuOpen(false); }}>Скачать каталог</button>
            <button className="menu-item" onClick={handleSurprise}>Удивите меня</button>
            <button className="menu-item" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? "Тёмная тема" : "Светлая тема"}
            </button>
          </nav>
        </>
      )}

      <div style={{ flex: 1 }}>
        {currentPage === "about" && (
          <section className="panel">
            <h1 className="page-title">О проекте</h1>
            <div className="page-content">
              <p>Здесь будет текст, описывающий работу сайта, историю коллекции и цели проекта.</p>
              <p className="muted">(Текст будет добавлен позже)</p>
            </div>
          </section>
        )}

        {currentPage === "download" && (
          <section className="panel">
            <h1 className="page-title">Скачать каталог</h1>
            <div className="page-content">
              <p>Вы можете сохранить полный каталог книг в формате CSV. Файл откроется в Excel или любой программе для работы с таблицами.</p>
              <p>В каталог включены все данные: ID, название, авторы, год, издательство, категории, жанры, аннотация, место хранения и ссылка на PDF-файл.</p>
              <button className="secondary" style={{ marginTop: 12 }} onClick={handleDownloadCsv}>
                Скачать каталог (CSV)
              </button>
            </div>
          </section>
        )}

        {currentPage === "catalog" && (
          <>
            <section className="panel">
              <strong>Каталог для посетителей</strong>
              <p className="muted">Используйте поиск по библиографическим данным или откройте фильтры, чтобы уточнить категорию, жанр и год издания.</p>
            </section>

            <section className="search-area" aria-label="Поиск и фильтры">
                            <div className="search-line">
                {/* Общий контейнер для инпута и тумблера */}
                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  flex: "1 1 320px", 
                  background: "var(--color-surface)", 
                  border: "1.5px solid var(--color-border)", 
                  borderRadius: "6px", 
                  paddingRight: "12px",
                  transition: "border-color 0.15s, box-shadow 0.15s"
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
                  
                  {/* Тумблер внутри прямоугольника */}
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
                      <small className="muted">Доступный диапазон: {yearBounds.min}–{yearBounds.max}</small>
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

            <p className="muted">Найдено книг: {visibleBooks.length}</p>

            {visibleBooks.length === 0 ? (
              <section className="panel">По вашему запросу ничего не найдено.</section>
            ) : (
              <>
                <section className="grid">
                  {visibleBooks.slice(0, visibleCount).map((book: Book) => {
                    const fileUrl = getPdfUrl(book);
                    const rackName = getRackName(book.rack);
                    const hasToc = !!(book.toc && book.toc.length > 0);
                    return (
                      <article className="book-card" key={book.id}>
                        <span className="tag">{(book.categories || []).join(", ") || "Без категории"}</span>
                        {fileUrl && <PdfCover src={fileUrl} coverUrl={book.coverUrl} alt={`Обложка книги «${book.title}»`} />}
                        <div className="book-info">
                          <h2>
                            <button
                              className="title-btn"
                              onClick={() => setSelectedBook(book)}
                              type="button"
                            >
                              {book.title}
                            </button>
                          </h2>
                          {book.authors.length > 0 && (<p><strong>Автор</strong>{book.authors.join(", ")}</p>)}
                          {book.year && (<p><strong>Год издания</strong>{book.year}</p>)}
                          {book.publisher && (<p><strong>Издательство</strong>{book.publisher}</p>)}

                          {(book.rack || book.shelf) && (
                            <p><strong>Место хранения</strong>{rackName}, полка № {book.shelf || "—"}</p>
                          )}

                          <div className="card-actions">
                            <button className="secondary" onClick={() => setSelectedBook(book)}>Подробнее</button>
                            {hasToc && (
                              <button className="secondary" onClick={() => setTocBook(book)}>Оглавление</button>
                            )}
                            {fileUrl && (
                              <a
                                href={fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => { e.preventDefault(); handleDownloadPdf(book); }}
                              >
                                Скачать PDF
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </section>

                {visibleCount < visibleBooks.length && (
                  <div className="load-more-container">
                    <button type="button" className="secondary" onClick={() => setVisibleCount((prev) => prev + 10)}>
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
          <div className="logo-placeholder">Логотип музея</div>
          <div className="logo-placeholder">Логотип университета</div>
          <div className="logo-placeholder">Логотип партнёра</div>
        </div>
        <p className="footer-copyright">© Дом-музей П. П. Бажова, 2026</p>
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
            <div className="topbar">
              <h2>{selectedBook.title}</h2>
              <button className="secondary" onClick={() => setSelectedBook(null)}>Закрыть</button>
            </div>

            <div className="modal-book-layout">
              {getPdfUrl(selectedBook) && (
                <div className="modal-cover">
                  <PdfCover src={getPdfUrl(selectedBook)} coverUrl={selectedBook.coverUrl} alt={`Обложка книги «${selectedBook.title}»`} />
                </div>
              )}
              <div className="modal-book-main">
                <p><strong>Автор:</strong> {selectedBook.authors.join(", ") || "—"}</p>
                <p><strong>Год:</strong> {selectedBook.year ?? "—"}</p>
                <p><strong>Издательство:</strong> {selectedBook.publisher || "—"}</p>
                <p><strong>Категории:</strong> {(selectedBook.categories || []).join(", ") || "—"}</p>
                <p><strong>Жанры:</strong> {selectedBook.genres?.join(", ") || "—"}</p>
                <p><strong>Шкаф:</strong> {getRackName(selectedBook.rack)}</p>
                <p><strong>Полка:</strong> {selectedBook.shelf || "—"}</p>
                <p><strong>Инвентарный номер:</strong> {selectedBook.inventoryNumber || "—"}</p>
              </div>
            </div>

            <p><strong>Аннотация:</strong> {selectedBook.annotation || "—"}</p>
              
            <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap", alignItems: "center" }}>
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
  );
}