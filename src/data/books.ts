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
    "id": "B-0028",
    "title": "Обыкновенный человек (серия \"Бойцы трудового фронта\")",
    "authors": [
      "С. Миасов"
    ],
    "year": 1942,
    "publisher": "Профиздат. Свердловск",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Рассказы и новеллы",
      "Очерки"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0028",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0028.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": []
  },
  {
    "id": "B-0027",
    "title": "Литературный альманах. 3 часть",
    "authors": [
      "Коллектив авторов"
    ],
    "year": 1937,
    "publisher": "ОГИЗ. Свердловское областное издательство. Свердловск",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Коллективные литературные сборники",
      "Сборники стихотворений",
      "Сборники народного фольклора",
      "Сборники уральских писателей"
    ],
    "annotation": "В третьем очередном альманахе напечатаны новые произведения - стихотворения, рассказы, отрывки из повестей - свердловских писателей; кроме того - в альманахе помещены материалы по уральскому фольклору и литературному наследству.",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0027",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0027.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "К. Мурзали — Наследство",
        "page": 3
      },
      {
        "title": "Его же — Богатыри",
        "page": 4
      },
      {
        "title": "Его же — Земля ",
        "page": 6
      },
      {
        "title": "В. Занадворов — Рудознатец",
        "page": 8
      },
      {
        "title": "Его же — Девушкам, уезжающим на Дальний Восток",
        "page": 10
      },
      {
        "title": "А. Бычков — Вступление к северной поэме",
        "page": 11
      },
      {
        "title": "Его же — Торжество ",
        "page": 12
      },
      {
        "title": "Его же — Весенний дождь прошел ",
        "page": 12
      },
      {
        "title": "Н. Попов — Разговор с лесом",
        "page": 13
      },
      {
        "title": "С. Караваев — На самолете",
        "page": 14
      },
      {
        "title": "В. Стариков — Новый год",
        "page": 15
      },
      {
        "title": "Его же — Ошибка ",
        "page": 27
      },
      {
        "title": "М. Анчаров — Стеклянщик Хаим",
        "page": 39
      },
      {
        "title": "К. Филиппова — Семья Гершеля",
        "page": 63
      },
      {
        "title": "П. Огарков — На плотинке ",
        "page": 87
      },
      {
        "title": "Н. Попова — Пестерь ",
        "page": 112
      },
      {
        "title": "С. Шмаков — Переполох",
        "page": 122
      },
      {
        "title": "Его же — Чутье",
        "page": 126
      },
      {
        "title": "Его же — Мавлит Зарипов",
        "page": 129
      },
      {
        "title": "Т. Чернышева — Камешки",
        "page": 133
      },
      {
        "title": "Ее же — Сестра",
        "page": 137
      },
      {
        "title": "М. Кучеренко — Над обрывом",
        "page": 143
      },
      {
        "title": "Его же — Отцы ",
        "page": 147
      },
      {
        "title": "З. Егоров — Никон ",
        "page": 150
      },
      {
        "title": "М. Углев — Старик ",
        "page": 156
      },
      {
        "title": "В. Занадворов — Муржество",
        "page": 165
      },
      {
        "title": "Сказки Хмелинина — Приказчиковы подошвы ",
        "page": 181
      },
      {
        "title": "Его же — Солнечны камешки",
        "page": 185
      },
      {
        "title": "Его же — Марков камень ",
        "page": 191
      },
      {
        "title": "А. Ладейщиков — Художник уральской жизни (к юбилею Д. Н. Мамина-Сибиряка)",
        "page": 228
      },
      {
        "title": "Литературные пародии ",
        "page": 240
      }
    ]
  },
  {
    "id": "B-0026",
    "title": "Абай",
    "authors": [
      "Мухтар Ауэзов"
    ],
    "year": 1945,
    "publisher": "Фабрика детской книги Детгиза Наркомпроса РСФСР",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Романы",
      "Социальная и реалистическая проза"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0026",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0026.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "Возвращение ",
        "page": 3
      },
      {
        "title": "В вихре",
        "page": 64
      },
      {
        "title": "В пути",
        "page": 97
      },
      {
        "title": "В дебрях",
        "page": 145
      },
      {
        "title": "По предгорьям",
        "page": 188
      },
      {
        "title": "На подъеме",
        "page": 241
      },
      {
        "title": "В вышине",
        "page": 287
      },
      {
        "title": "Абай (Ибрагим) Кунанбаев",
        "page": 381
      }
    ]
  },
  {
    "id": "B-0025",
    "title": "Стихи. Поэмы. Избранное",
    "authors": [
      "Тарас Шевченко"
    ],
    "year": 1942,
    "publisher": "Государственное Издательство Детской Литературы НКП РСФСР",
    "categories": [
      "Художественная литература",
      "Сборники и собрания сочинений"
    ],
    "category": "Художественная литература",
    "genres": [
      "Поэзия",
      "Избранные произведения",
      "Сборники стихотворений"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0025",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0025.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "«Как умру — похороните...» Перевод Н. Тихонова ",
        "page": 3
      },
      {
        "title": "«Ревёт и стонет Днепр широкий...» Перевод М. Исаковского",
        "page": 4
      },
      {
        "title": "Ветер буйный, ветер буйный... Перевод Л. Длигача",
        "page": 6
      },
      {
        "title": "«Я не болен, и не ранен...» Перевод М. Исаковского",
        "page": 10
      },
      {
        "title": "«Думы мои, думы мои...» Перевод А. Твардовского ",
        "page": 11
      },
      {
        "title": "«Для чего мне чёрны брови...» Перевод Н. Горелая ",
        "page": 12
      },
      {
        "title": "Иван Подкова. Перевод М. Михайлова",
        "page": 14
      },
      {
        "title": "«Люди добрые, не бойтесь...» Перевод Л. Длигача",
        "page": 15
      },
      {
        "title": "К мертвым и живым и нерожденным землякам моим. На Украине и не на Украине сущим, мое дружеское послание. Перевод А. Твардовского",
        "page": 18
      },
      {
        "title": "Малиновый Марьино. Перевод В. Звягинцевой",
        "page": 20
      },
      {
        "title": "«Мне безразлично, жить я буду...» Перевод А. Суркова ",
        "page": 21
      },
      {
        "title": "Т. Г. Шевченко. Перевод М. Исаковского",
        "page": 22
      },
      {
        "title": "Н. Костомарову. Перевод В. Звягинцевой",
        "page": 23
      },
      {
        "title": "«Н. С. (Когда мне лет тринадцать было...)» Перевод А. Твар- довского",
        "page": 25
      },
      {
        "title": "А. О. Козачковскому. Перевод А. Костомолотова",
        "page": 29
      },
      {
        "title": "«И рос я в дыляной сторонке...» Перевод В. Державина",
        "page": 31
      },
      {
        "title": "«Не для людей и не для славы...» Перевод Н. Ушакова",
        "page": 32
      },
      {
        "title": "«Ценят-переценят чернобровые...» Перевод М. Исаковского",
        "page": 33
      },
      {
        "title": "«Пропащая стежечка...» Перевод Е. Благининой ",
        "page": 34
      },
      {
        "title": "«За солнцем облако плывет...» Перевод Е. Благининой",
        "page": 35
      },
      {
        "title": "«И золотую, дорогую...» Перевод М. Зенкевича ",
        "page": 36
      },
      {
        "title": "«Считаю я ссыльные дни и ночи...» Перевод Н. Ушакова",
        "page": 37
      },
      {
        "title": "«Минувших дней суровые преданья...» Перевод Ф. Сологуб",
        "page": 39
      },
      {
        "title": "Поля. Перевод М. Исаковского",
        "page": 40
      },
      {
        "title": "Муза. Перевод М. Рыльского",
        "page": 41
      },
      {
        "title": "Сон. Перевод А. Плещеева ",
        "page": 42
      },
      {
        "title": "Комедия. Перевод М. Исаковского ",
        "page": 44
      },
      {
        "title": "«Нет, бога я не упрекаю...» Перевод Ф. Сологуба ",
        "page": 45
      },
      {
        "title": "«О люди бедные, земные!..» Перевод Ф. Сологуба ",
        "page": 46
      },
      {
        "title": "Сон. (Отрывок.) Перевод В. Державина ",
        "page": 48
      },
      {
        "title": "Еретик. Перевод В. Державинского ",
        "page": 52
      },
      {
        "title": "Батрачка. Перевод Е. Благининой ",
        "page": 62
      },
      {
        "title": "Чернец. Перевод В. Державинского ",
        "page": 76
      }
    ]
  },
  {
    "id": "B-0024",
    "title": "Мартин Иден",
    "authors": [
      "Джек Лондон"
    ],
    "year": 1949,
    "publisher": "Ленинградское газетно-журнальное и книжное издательство",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Романы"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0024",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0024.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": []
  },
  {
    "id": "B-0023",
    "title": "Пионеры",
    "authors": [
      "Елена Фёдоровна Бобинская"
    ],
    "year": 1925,
    "publisher": "\"Земля и Фабрика\" Москва-Ленинград",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Повести"
    ],
    "annotation": "Автор этой повести, польская писательница, сумела близко и правильно подойти к детскому движению и схватить его сущность.\n\nТема взята из лагерной жизни одного из пионерских отрядов, и хотя автор только изредка бывал в лагере, однако сумел описать его жизнь так ярко и так правдиво, как не сумел этого сделать никто до сих пор. Можно прямо сказать, что эта повесть является лучшей вещью, которая написана пока об юных пионерах, об этом небывалом детском коммунистическом движении, охватившем свыше полутора миллионов детей Советского Союза. Автору удалось передать ту инициативу, ту самодеятельность самих детей, которая является основой нашей работы.\n\nЭту книгу надо рекомендовать для чтения не только в пионерских отрядах, но и среди широких рабочих масс. Родителям юных пионеров она будет вдвойне полезна, так как даст тот бытовой материал пионерской жизни в лагере, о котором у нас существует очень неправильное представление.",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0023",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0023.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0023_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "Предисловие",
        "page": 3
      },
      {
        "title": "Пионеры идут!",
        "page": 5
      },
      {
        "title": "В лагере пионеров",
        "page": 6
      },
      {
        "title": "Сигнальная труба",
        "page": 7
      },
      {
        "title": "Пионерки",
        "page": 10
      },
      {
        "title": "Смех",
        "page": 12
      },
      {
        "title": "Питомцы лагеря",
        "page": 14
      },
      {
        "title": "„Бандит“",
        "page": 16
      },
      {
        "title": "Помощь с горы",
        "page": 22
      },
      {
        "title": "Новая смена",
        "page": 25
      },
      {
        "title": "Тревога",
        "page": 32
      },
      {
        "title": "Неожиданное путешествие",
        "page": 39
      },
      {
        "title": "Пропажа найдена!",
        "page": 45
      },
      {
        "title": "На безлюдном острове",
        "page": 51
      },
      {
        "title": "Выручили!",
        "page": 59
      },
      {
        "title": "Пионеры на работе",
        "page": 69
      },
      {
        "title": "Первая победа",
        "page": 71
      },
      {
        "title": "Волшебная бумага",
        "page": 75
      },
      {
        "title": "„Мы наш, мы новый мир построим“",
        "page": 86
      },
      {
        "title": "Клуб имени Ленина",
        "page": 90
      },
      {
        "title": "Поляна через 10 лет",
        "page": 100
      }
    ]
  },
  {
    "id": "B-0022",
    "title": "Через Московию на Восток",
    "authors": [
      "Владимир Леонтьевич Снегирёв"
    ],
    "year": 1928,
    "publisher": "Газета \"Гудок\"",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Историческая проза"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0022",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0022.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0022_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0021",
    "title": "Письма О Жизни",
    "authors": [
      "Коллектив авторов"
    ],
    "year": 1936,
    "publisher": "Свердловское Областное Издательство",
    "categories": [
      "Сборники и собрания сочинений",
      "Художественная литература"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Коллективные литературные сборники",
      "Письма и переписка"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0021",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0021.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0021_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0015",
    "title": "Сочинения V",
    "authors": [
      "Иван Сергеевич Тургенев"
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
    "toc": [
      {
        "title": "Рудин. Роман (1855)",
        "page": 5
      },
      {
        "title": "Дворянское гнездо. Роман (1858)",
        "page": 125
      },
      {
        "title": "Примечания",
        "page": 275
      }
    ]
  },
  {
    "id": "B-0014",
    "title": "Сборник Грамматических Упражнений",
    "authors": [
      "Василий Николаевич Сатаров"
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
    "toc": [
      {
        "title": "Имя существительное",
        "page": 3
      },
      {
        "title": "Имя прилагательное",
        "page": 18
      },
      {
        "title": "Глагол",
        "page": 31
      },
      {
        "title": "Причастия",
        "page": 43
      },
      {
        "title": "Деепричастия",
        "page": 45
      },
      {
        "title": "Имя числительное",
        "page": 47
      },
      {
        "title": "Местоимение",
        "page": 51
      },
      {
        "title": "Наречие",
        "page": 60
      },
      {
        "title": "Предлог",
        "page": 67
      },
      {
        "title": "Союз",
        "page": 69
      },
      {
        "title": "Знаки препинания",
        "page": 71
      }
    ]
  },
  {
    "id": "B-0013",
    "title": "О Природе Вирусов И Микробов",
    "authors": [
      "Геворг Мнацаканович Бошьян"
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
    "toc": [
      {
        "title": "Предисловие",
        "page": 3
      },
      {
        "title": "Введение",
        "page": 5
      },
      {
        "title": "Глава I. О микробах, осложняющих вирусные болезни, и о фильтрующихся формах бактерий",
        "page": 9
      },
      {
        "title": "Глава II. Инфекционная анемия лошадей",
        "page": 14
      },
      {
        "title": "Вирулетность микробов, полученных из вируса инфекционной анемии лошадей",
        "page": 18
      },
      {
        "title": "Возбудитель инфекционной анемии",
        "page": 19
      },
      {
        "title": "Вирусоносительство при инфекционной анемии",
        "page": 37
      },
      {
        "title": "Токсин из микроба анемии лошадей",
        "page": 52
      },
      {
        "title": "Гиперимунная сыворотка против инфекционной анемии лошадей",
        "page": 57
      },
      {
        "title": "Вакцинация лошадей против инфекционной анемии",
        "page": 61
      },
      {
        "title": "Микробная форма вируса псевдочумы птиц",
        "page": 64
      },
      {
        "title": "Микробная форма вируса чумы свиней",
        "page": 66
      },
      {
        "title": "Микробные формы других фильтрующихся вирусов",
        "page": 73
      },
      {
        "title": "Глава III. Изменчивость",
        "page": 76
      },
      {
        "title": "Культивирование и превращение вирусов в микроорганизмы",
        "page": 78
      },
      {
        "title": "Делимость клетки",
        "page": 90
      },
      {
        "title": "Кристаллизация",
        "page": 91
      },
      {
        "title": "Устойчивость микробов и вирусов",
        "page": 104
      },
      {
        "title": "Глава IV. Инактивация и реактивация вирусов и бактерий",
        "page": 111
      },
      {
        "title": "О природе аллергенов",
        "page": 113
      },
      {
        "title": "О природе бактериофага",
        "page": 122
      },
      {
        "title": "О природе антибиотиков",
        "page": 123
      },
      {
        "title": "О природе лечебно-профилактических сывороток",
        "page": 126
      },
      {
        "title": "Об иммунитете",
        "page": 136
      },
      {
        "title": "Заключение",
        "page": 143
      }
    ]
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
      "Иустин Штёклин"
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
    "toc": [
      {
        "title": "Саранча",
        "page": 5
      },
      {
        "title": "Взятие Великошумска",
        "page": 59
      },
      {
        "title": "Соть",
        "page": 181
      },
      {
        "title": "Нашествие",
        "page": 465
      },
      {
        "title": "Лёнушка",
        "page": 531
      },
      {
        "title": "Слава России",
        "page": 593
      },
      {
        "title": "Неизвестному американскому другу. Первое письмо",
        "page": 597
      },
      {
        "title": "Неизвестному американскому другу. Второе письмо",
        "page": 606
      },
      {
        "title": "Размышления у Киева",
        "page": 615
      },
      {
        "title": "Ярость",
        "page": 620
      },
      {
        "title": "Речь о Чехове",
        "page": 624
      },
      {
        "title": "Судьба поэта",
        "page": 631
      },
      {
        "title": "Величавая слава",
        "page": 645
      }
    ]
  },
  {
    "id": "B-0009",
    "title": "Путешествие из Петербурга в Москву",
    "authors": [
      "Александр Николаевич Радищев"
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
    "toc": [
      {
        "title": "Л. Тимофеев. О \"Путешествии из Петербурга в Москву\"",
        "page": 3
      },
      {
        "title": "ПУТЕШЕСТВИЕ ИЗ ПЕТЕРБУРГА В МОСКВУ",
        "page": 9
      },
      {
        "title": "Приложение: \"ВОЛЬНОСТЬ\" (Ода)",
        "page": 147
      },
      {
        "title": "Словарь",
        "page": 162
      }
    ]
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
      "Книжные издания"
    ],
    "category": "Книжные издания",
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
  },
  {
    "id": "B-0020",
    "title": "Зоотехния собаководства. Издание второе",
    "authors": [
      "Иннокентий Федорович Антипин"
    ],
    "year": 1937,
    "publisher": "Свердловское областное издательство. Свердловск",
    "categories": [
      "Учебные и методические издания"
    ],
    "category": "Учебные и методические издания",
    "genres": [
      "Учебники",
      "Учебные пособия"
    ],
    "annotation": "Книга эта - зоотехнический минимум по вопросам ухода, содержания, разведения и изучения собак. особое внимание в ней уделено методом зоотехнического подбора и отбора, повышающим хозяйственно-полезные свойства и признаки собак.\nКнига рассчитана на массового читателя, серьёзно интересующегося вопросами собаководства.",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0020",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0020.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "Введение. Происхождение домашней собаки",
        "page": 3
      },
      {
        "title": "Глава I. Деление на породы. Систематика пород",
        "page": 8
      },
      {
        "title": " Породообразующие признаки",
        "page": 8
      },
      {
        "title": "Группы пород",
        "page": 11
      },
      {
        "title": " Породы собак, разводимые в СССР",
        "page": 13
      },
      {
        "title": "Систематика пород",
        "page": 14
      },
      {
        "title": "Глава II. Изменчивость организмов",
        "page": 18
      },
      {
        "title": "Изменчивость собак",
        "page": 18
      },
      {
        "title": "Категории изменчивости",
        "page": 20
      },
      {
        "title": "Дегенеративные явления ",
        "page": 24
      },
      {
        "title": "Глава III. Влияние среды на организм",
        "page": 28
      },
      {
        "title": "Общие положения",
        "page": 28
      },
      {
        "title": "Климат",
        "page": 29
      },
      {
        "title": "Управление ",
        "page": 31
      },
      {
        "title": "Пища",
        "page": 33
      },
      {
        "title": "Школа дрессировки",
        "page": 34
      },
      {
        "title": "Акклиматизация",
        "page": 35
      },
      {
        "title": "Глава IV. Изучение изменчивости",
        "page": 36
      },
      {
        "title": "Общие положения",
        "page": 36
      },
      {
        "title": "Род изменчивости ",
        "page": 37
      },
      {
        "title": "Изучение индивидуальной изменчивости",
        "page": 37
      },
      {
        "title": "Изучение групповой изменчивости",
        "page": 42
      },
      {
        "title": "Корреляции",
        "page": 45
      },
      {
        "title": "Глава V. Генетика",
        "page": 47
      },
      {
        "title": "Значение генетики",
        "page": 47
      },
      {
        "title": "Наследственные правила Менделя ",
        "page": 49
      },
      {
        "title": "Пол и размножение с полом наследственность ",
        "page": 68
      },
      {
        "title": "Глава VI. Прикладное учение о наследственности",
        "page": 70
      },
      {
        "title": "Атавизм и взаимодействие генов",
        "page": 70
      },
      {
        "title": "Множественность действия генов. Летальные гены ",
        "page": 72
      },
      {
        "title": "О наследовании приобретенных признаков",
        "page": 74
      },
      {
        "title": "Критика менделизма ",
        "page": 78
      },
      {
        "title": "Массовое изучение генетики собак",
        "page": 78
      },
      {
        "title": "Предрассудки в разведении животных",
        "page": 81
      },
      {
        "title": "Глава VII. Разведение",
        "page": 82
      },
      {
        "title": "Чистое разведение ",
        "page": 82
      },
      {
        "title": "Родственное разведение  ",
        "page": 83
      },
      {
        "title": "Межпородная гибридизация",
        "page": 89
      },
      {
        "title": " Межвидовая и межродовая гибридизация ",
        "page": 94
      },
      {
        "title": " Отбор по крови ",
        "page": 94
      },
      {
        "title": "Глава VIII. Подбор (селекция)",
        "page": 95
      },
      {
        "title": "Искусственный подбор ",
        "page": 95
      },
      {
        "title": "Глава IX. Племенной возраст. Выбор. Определение возраста собак по зубам",
        "page": 115
      },
      {
        "title": " Племенные книги и племенные записи ",
        "page": 115
      },
      {
        "title": "Выбор. Происхождение, экстерьер собаки ",
        "page": 125
      },
      {
        "title": "Определение возраста собаки по зубам",
        "page": 129
      },
      {
        "title": " Глава X. Оценка собак",
        "page": 131
      },
      {
        "title": " · Существующие методы экспертизы ",
        "page": 131
      },
      {
        "title": "Зоотехнические методы оценки ",
        "page": 135
      },
      {
        "title": "Глава XI. Основы кормления и содержания",
        "page": 145
      },
      {
        "title": "Состав вещества и животного",
        "page": 145
      },
      {
        "title": "Переваримость и усвояемость корма ",
        "page": 150
      },
      {
        "title": "Корма ",
        "page": 154
      },
      {
        "title": "Общие правила кормления ",
        "page": 156
      },
      {
        "title": "Кормление и содержание щенков и кормящих сук ",
        "page": 157
      },
      {
        "title": "Кормление и содержание племенных собак ",
        "page": 161
      },
      {
        "title": "Кормление и содержание растущего молодняка ",
        "page": 165
      },
      {
        "title": "Глава XII. Служебные породы",
        "page": 169
      },
      {
        "title": "Немецкая овчарка",
        "page": 174
      },
      {
        "title": "Доберман-пинчер",
        "page": 174
      },
      {
        "title": "Эрдель-терьер",
        "page": 176
      },
      {
        "title": "Ротвейлер",
        "page": 178
      },
      {
        "title": "Северная остроухая",
        "page": 180
      },
      {
        "title": "Лайка мелкая",
        "page": 180
      },
      {
        "title": "Гончая английская",
        "page": 184
      },
      {
        "title": "Гончая русская",
        "page": 185
      },
      {
        "title": "Борзая псов",
        "page": 185
      },
      {
        "title": "Южно-русская овчарка ",
        "page": 188
      },
      {
        "title": "Туркменская овчарка ",
        "page": 190
      },
      {
        "title": "Кавказская овчарка ",
        "page": 191
      },
      {
        "title": "Пойнтер ",
        "page": 193
      },
      {
        "title": "Ирландский сеттер",
        "page": 197
      },
      {
        "title": "Английский сеттер ",
        "page": 202
      },
      {
        "title": " Использованная литература",
        "page": 207
      }
    ]
  },
  {
    "id": "B-0019",
    "title": "Краткий курс алгебры и собрание алгебраических задач. Часть 1",
    "authors": [
      "Валериан Яковлевич Гебель"
    ],
    "year": 1910,
    "publisher": "Типография Русского Товарищества, Москва",
    "categories": [
      "Учебные и методические издания"
    ],
    "category": "Учебные и методические издания",
    "genres": [
      "Учебники",
      "Учебные пособия",
      "Сборники упражнений"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0019",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0019.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "Предварительные понятия",
        "page": 1
      },
      {
        "title": "Отрицательные числа",
        "page": 9
      },
      {
        "title": "Сложение",
        "page": 14
      },
      {
        "title": "Вычитание",
        "page": 15
      },
      {
        "title": "Умножение",
        "page": 17
      },
      {
        "title": "Деление ",
        "page": 23
      },
      {
        "title": "Разложение многочлена на множителей",
        "page": 27
      },
      {
        "title": "О делимости алгебраич. количеств",
        "page": 29
      },
      {
        "title": "Алгебраические дроби",
        "page": 33
      },
      {
        "title": "Пропорции",
        "page": 40
      },
      {
        "title": "Решение уравнений 1 степени с 1 неизвестным",
        "page": 51
      },
      {
        "title": "Уравнение со многими неизвестными",
        "page": 59
      },
      {
        "title": "Исследование уравнений первой степени",
        "page": 71
      },
      {
        "title": "Возвышение в степень",
        "page": 77
      },
      {
        "title": "Извлечение корня",
        "page": 79
      },
      {
        "title": "Извлечение квадр. корня из чисел",
        "page": 81
      },
      {
        "title": "Извлечение кубич. корня из чисел",
        "page": 88
      },
      {
        "title": "Действия с иррациональными количествами",
        "page": 92
      },
      {
        "title": "Дробные и отрицательные показатели",
        "page": 96
      },
      {
        "title": "Уравнения II степени с 1 неизвестным",
        "page": 100
      },
      {
        "title": "Уравнения высш. степеней, приводимые к квадратным",
        "page": 114
      },
      {
        "title": "Уравнения II степени с 2 неизвестными",
        "page": 116
      },
      {
        "title": "Арифметическая прогрессия",
        "page": 120
      },
      {
        "title": "Геометрическая прогрессия",
        "page": 125
      },
      {
        "title": "Неопределенные уравнения",
        "page": 132
      }
    ]
  },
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
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0018_cover.jpg",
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
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0017_cover.jpg",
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
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0016_cover.jpg",
    "processing": true,
    "toc": []
  }
];
