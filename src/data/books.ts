export type TocEntry = { title: string; page: number };

export type Book = {
  id: string;
  title: string;
  authors: string[];
  year?: number;
  publisher?: string;
  categories?: string[];
  category?: string;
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
  coverUrl?: string;
  processing?: boolean;
  toc?: TocEntry[];
};

export const books: Book[] = [
  {
    "id": "B-0018",
    "title": "Песни пионеров",
    "authors": [
      "С.А. Левитина"
    ],
    "year": 1935,
    "publisher": "Государственное издательство УзССР, Ташкент",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Поэзия",
      "Детские произведения"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0018",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0018.pdf",
    "published": true,
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0018_cover.jpg",
    "ocrUrl": "",
    "processing": true,
    "toc": []
  },
  {
    "id": "B-0017",
    "title": "Евгений Онегин",
    "authors": [
      "А.С. Пушкин"
    ],
    "year": 1947,
    "publisher": "ОГИЗ ГОСЛИТИЗДАТ",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Романы",
      "Поэзия"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0017",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0017.pdf",
    "published": true,    
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0017_cover.jpg",
    "ocrUrl": "",
    "processing": true,
    "toc": []
  },
  {
    "id": "B-0016",
    "title": "Дмитрий Донской",
    "authors": [
      "А.В. Карасев",
      "Г.И. Оськин"
    ],
    "year": 1950,
    "publisher": "Военное издательство военного министерства Союза ССР, Москва",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Биографии",
      "Историческая проза",
      "Очерки"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0016",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0016.pdf",
    "published": true,
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0016_cover.jpg",
    "ocrUrl": "",
    "processing": true,
    "toc": []
  },
  {
    "id": "B-0015",
    "title": "Сочинения V",
    "authors": [
      "И. С. Тургенев"
    ],
    "year": 1930,
    "publisher": "Государственное Издательство",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Антологии"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0015",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0015.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0015_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0014",
    "title": "Сборник Грамматических Упражнений",
    "authors": [
      "В. Н. Сатаров"
    ],
    "year": 1913,
    "publisher": "Товарищество И. Д. Сытина",
    "categories": [
      "Учебные и методические издания"
    ],
    "category": "Учебные и методические издания",
    "genres": [
      "Сборники упражнений"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0014",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0014.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0014_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0013",
    "title": "О Природе Вирусов И Микробов",
    "authors": [
      "Г. М. Бошьян"
    ],
    "year": 1950,
    "publisher": "МЕДГИЗ",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [
      "Монографии"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0013",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0013.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0013_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0012",
    "title": "Завершим Разгром Кондратьевщины",
    "authors": [
      "А. А. Садовский"
    ],
    "year": 1931,
    "publisher": "Государственное Издательство Сельскохозяйственной И Колхозно-Кооперативной Литературы",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [
      "Монографии",
      "Исторические исследования"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0012",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0012.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0012_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0011",
    "title": "Арифметический Задачник",
    "authors": [
      "И. Штёклин"
    ],
    "year": 1914,
    "publisher": "Типография Т-ва И.Д. Сытина",
    "categories": [
      "Учебные и методические издания"
    ],
    "category": "Учебные и методические издания",
    "genres": [
      "Сборники упражнений"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0011",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0011.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0011_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0010",
    "title": "Избранное",
    "authors": [
      "Леонид Леонов"
    ],
    "year": 1946,
    "publisher": "ОГИЗ ГОСЛИТИЗДАТ",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Избранные произведения"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0010",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0010.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0010_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0009",
    "title": "Путешествие из Петербурга в Москву",
    "authors": [
      "А. Радищев"
    ],
    "year": 1944,
    "publisher": "ДЕТГИЗ",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Романы",
      "Повести",
      "Детские произведения"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0009",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0009.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0009_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0005",
    "title": "На Урале",
    "authors": [
      "Сергей Васильев"
    ],
    "year": 1944,
    "publisher": "Детгиз, Москва",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Рассказы и новеллы",
      "Стихотворения",
      "Поэзия"
    ],
    "annotation": "Собрание стихотворений С. Васильева. Рисунки В. Таубера. Государственное издательство детской литературы минпроса РСФСР. ",
    "rack": "1",
    "shelf": "3",
    "inventoryNumber": "B-0005",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0005.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0005_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0006",
    "title": "Горькая линия",
    "authors": [
      "Иван Шухов"
    ],
    "year": 1940,
    "publisher": "Казахстанское издательство художественной литературы",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Романы",
      "Историческая проза"
    ],
    "annotation": "Горькая линия - одно из линейных укреплений между Яиком и Иртышом, защищавших южные рубежи Российской империи с середины XVIII и до начала XX века от набегов азиатских кочевников. Охрана таких укреплений традиционно была возложена на казаков. И далеко не всегда их жизнь на границе протекала неспешно и мирно...\nРоман Ивана Петровича Шухова повествует о событиях, происходивших в Яицкой степи в канун Первой мировой войны.",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0006",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0006.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0006_cover.jpg",
    "processing": false,
    "toc": []
  }
];
