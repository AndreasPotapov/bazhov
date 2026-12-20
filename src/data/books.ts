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
    "id": "B-0042",
    "title": "Баллады и песни английского народа",
    "authors": [
      "коллектив авторов"
    ],
    "year": 1942,
    "publisher": "Государственное издательство детской литературы НКП РСФСР (Детгиз), Москва — Ленинград",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Сборники народного фольклора"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0042",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0042.pdf",
    "published": true,
    "ocrUrl": "",
    "processing": true,
    "toc": [
      {
        "title": "Вальтер Скотт. Роза. (Перевод Т. Щепкиной-Куперник) ",
        "page": 3
      },
      {
        "title": "Роберт Бернс. Лучший парец. (Перевод С. Маршака)",
        "page": 4
      },
      {
        "title": "Народная баллада. Мэри Амбри. (Перевод В. Левика) ",
        "page": 5
      },
      {
        "title": "Байрон. Ты кончил жизни путь. (Перевод А. Плещеева)",
        "page": 7
      },
      {
        "title": "Вульф. На погребение сэра Джона Мура. (Перевод И. Козлова)",
        "page": 8
      },
      {
        "title": "Роберт Саути. Суд божий над епископом. (Перевод В. Жуковского)",
        "page": 9
      },
      {
        "title": "Роберт Стивенсон. Вересковый мед. (Перевод С. Маршака)",
        "page": 12
      },
      {
        "title": "Теннисон. Годвина. (Перевод И. Бунина)",
        "page": 14
      },
      {
        "title": "Вильям Блейк. Король Гвин. (Перевод С. Маршака)",
        "page": 17
      },
      {
        "title": "Народная баллада. Робин Гуд и Маленький Джон. (Перевод М. Цветаевой) ",
        "page": 20
      },
      {
        "title": "Народная баллада. Робин Гуд спасает трех стрелков. (Перевод М. Цветаевой)",
        "page": 25
      },
      {
        "title": "Народная шотландская песня. Ворон к ворону летит. (Перевод А. Пушкина) ",
        "page": 28
      },
      {
        "title": "Народная шотландская баллада. Эдвард. (Перевод А. К. Толстого)",
        "page": 29
      },
      {
        "title": "Народная баллада. Трагедия Дугласов. (Перевод С. Маршака)",
        "page": 31
      },
      {
        "title": "Народная баллада. Королева Элинор. (Перевод С. Маршака)",
        "page": 33
      },
      {
        "title": "Вальтер Скотт. Иванов вечер. (Перевод В. Жуковского) ",
        "page": 35
      },
      {
        "title": "Вальтер Скотт. Разбойник. (Перевод Э. Багрицкого)",
        "page": 41
      },
      {
        "title": "Роберт Бернс. Макферсон перед казнью. (Перевод С. Маршака)",
        "page": 46
      },
      {
        "title": "Роберт Стивенсон. Бродяга. (Перевод Н. Кончаловской) ",
        "page": 47
      },
      {
        "title": "Шекспир. Зима. (Перевод Б. Пастернака) ",
        "page": 48
      },
      {
        "title": "Шекспир. Песни шута из «Короля Лира». (Перевод С. Маршака) ",
        "page": 49
      },
      {
        "title": "Роберт Бернс. Честная бедность. (Перевод С. Маршака) ",
        "page": 51
      },
      {
        "title": "Томас Худ. Песня о рубашке. (Перевод М. Михайлова)",
        "page": 53
      },
      {
        "title": "Чарльз Кингслей. На дюнах Ди. (Перевод Н. Кончаловской)",
        "page": 55
      },
      {
        "title": "Аллан Каннингем. Песня матроса. (Перевод В. Левика)",
        "page": 56
      },
      {
        "title": "Народная песня. Джонни. (Перевод Э. Багрицкого) ",
        "page": 57
      },
      {
        "title": "Детская песенка. Сказка о старушке. (Перевод С. Маршака)",
        "page": 59
      },
      {
        "title": "Детская песенка. Пирог. (Перевод С. Маршака)",
        "page": 60
      },
      {
        "title": "Детская песенка. Ключ от королевства. (Перевод С. Маршака)",
        "page": 61
      },
      {
        "title": "Послесловие ",
        "page": 62
      }
    ]
  },
  {
    "id": "B-0041",
    "title": "Воспоминания о Д. Н. Мамине-Сибиряке",
    "authors": [
      "Зинаида Александровна Ерошкина"
    ],
    "year": 1936,
    "publisher": "Свердловское областное издательство",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Биографии"
    ],
    "annotation": "Воспоминания современников о Д. Н. Мамине-Сибиряке, частью собранные из разных малодоступных широкому читателю изданий, частью написанные специально для настоящего сборника; воспоминания рисуют на общественно-историческом фоне эпохи личность писателя, его литературные, общественные и бытовые отношения в разные периоды жизни ",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0041",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0041.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0041_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "От составителя",
        "page": 3
      },
      {
        "title": "Д. Н. Мамин-Сибиряк о самом себе",
        "page": 5
      },
      {
        "title": "Удинцев В. Д. - Краткая летопись жизни Д. Н. Мамина-Сибиряка",
        "page": 9
      },
      {
        "title": "Удинцев Б. Д. - Уральский период жизни Д. Н. Мамина-Сибиряка",
        "page": 13
      },
      {
        "title": "Бирюков Е. - Д. Н. Мамин-семинарист",
        "page": 36
      },
      {
        "title": "Остроумов И. Г. - Что читал Д. Н. Мамин, будучи учеником второго класса пермской духовной семинарии",
        "page": 40
      },
      {
        "title": "Елпидин П. А. - Из бесед с теми, кто помнит Мамина",
        "page": 42
      },
      {
        "title": "Ч- и н В. — Черты из жизни Д. Н. Мамина на Урале ",
        "page": 46
      },
      {
        "title": "Ляпустин В. А. - Встречи, которые забыть нельзя",
        "page": 63
      },
      {
        "title": "П. Б. - Поездки Д. Н. Мамина-Сибиряка по приискам",
        "page": 70
      },
      {
        "title": "Шубин А. И. - Д. Н. Мамин в Екатеринбурге",
        "page": 73
      },
      {
        "title": "Луканин В. П. - Дядя Митя",
        "page": 82
      },
      {
        "title": "Удинцев Д. - Из воспоминаний о Мамине-Сибиряке",
        "page": 85
      },
      {
        "title": "Остроумов И. Г. - Мои встречи и отношения с Д. Н. Маминым",
        "page": 90
      },
      {
        "title": "Гейнрих В. М. - Воспоминания о Д. Н. Мамине-Сибиряке",
        "page": 98
      },
      {
        "title": "Колосов Ю. М. - Из жизненных встреч",
        "page": 100
      },
      {
        "title": "Б. Д. - Справки и воспоминания к петербургскому периоду жизни Д. Н. Мамина-Сибиряка",
        "page": 109
      },
      {
        "title": "Гейнрих В. М. - Воспоминания о Д. Н. Мамине-Сибиряке",
        "page": 116
      },
      {
        "title": "Елпатьевский С. Я. - Дмитрий Наркисович Мамин-Сибиряк ",
        "page": 120
      },
      {
        "title": "Телешев Н. Д. - Из встреч ",
        "page": 131
      },
      {
        "title": "Горький М. - Из очерка «Чужие люди»",
        "page": 133
      },
      {
        "title": "Петров Г. - Заслуженный праздник",
        "page": 137
      },
      {
        "title": "Батюшков Ф. Д. - Д. Н. Мамин-Сибиряк",
        "page": 139
      },
      {
        "title": "Остроумов И. Г. - Мои встречи и отношения с Д. Н. Маминым-Сибиряком",
        "page": 142
      },
      {
        "title": "Яковлев С. — Д. Н. Мамин-Сибиряк ",
        "page": 145
      },
      {
        "title": "Воробьев В. — Встречи с Д. Н. Маминым-Сибиряком",
        "page": 148
      },
      {
        "title": "Булычев Г. А. — Поездка к Д. Н. Мамину-Сибиряку в 1909 году",
        "page": 153
      },
      {
        "title": "Уральский П. (Заякин). — Из бесед и личных впечатлений",
        "page": 156
      },
      {
        "title": "Тихомиров Д. И. — Из жизни Д. Н. Мамина-Сибиряка",
        "page": 159
      },
      {
        "title": "Удинцев Д. — Из воспоминаний о Мамине-Сибиряке",
        "page": 165
      },
      {
        "title": "Купринал Л. — Воспоминания о Д. Н. Мамине-Сибиряке",
        "page": 166
      },
      {
        "title": "Глинский Л. — Памяти Д. Н. Мамина-Сибиряка",
        "page": 155
      },
      {
        "title": "Михайлов А. Т. — Д. Н. Мамин-Сибиряк",
        "page": 181
      },
      {
        "title": "Колосов Ю. М. — Из жизненных встреч",
        "page": 187
      },
      {
        "title": "Измайлов А. — Д. Н. Сибиряк ",
        "page": 195
      },
      {
        "title": "Неведомский Мих. — На могиле Мамина-Сибиряка",
        "page": 197
      },
      {
        "title": "Рукописи Д. Н. Мамина-Сибиряка",
        "page": 201
      },
      {
        "title": "Письма Д. Н. Мамина-Сибиряка",
        "page": 207
      },
      {
        "title": "Письма и документы, имеющие отношение к Мамину-Сибиряку",
        "page": 208
      },
      {
        "title": "Адреса и приветственные письма, полученные ко дню юбилея Мамина-Сибиряка 26 октября 1912 года",
        "page": 208
      },
      {
        "title": "Фотографии Д. Н. Мамина-Сибиряка",
        "page": 208
      },
      {
        "title": "Личная библиотека Мамина-Сибиряка",
        "page": 209
      },
      {
        "title": "Вещи Мамина-Сибиряка",
        "page": 213
      }
    ]
  },
  {
    "id": "B-0040",
    "title": "Уральский машиностроительный завод",
    "authors": [
      "Добровольский Борис Николаевич"
    ],
    "year": 1931,
    "publisher": "Государственное научно-техническое издательство (Москва — Ленинград)",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0040",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0040.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0040_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "Перспективы развития тяжелого машиностроения Союза и уральской машиностроительной промышленности",
        "page": 3
      },
      {
        "title": "Здания и сооружения завода",
        "page": 14
      },
      {
        "title": "Организация строительных работ",
        "page": 20
      },
      {
        "title": "Технологическая часть проекта",
        "page": 24
      },
      {
        "title": "Организация управления заводом",
        "page": 34
      },
      {
        "title": "Экономика будущего производства",
        "page": 37
      },
      {
        "title": "Генеральная смета завода",
        "page": 41
      },
      {
        "title": "План развертывания производства",
        "page": 44
      },
      {
        "title": "Приложение: Постановление ЦК ВКП(б)",
        "page": 46
      }
    ]
  },
  {
    "id": "B-0039",
    "title": "Живой огонек",
    "authors": [
      "Павел Петрович Бажов"
    ],
    "year": 1951,
    "publisher": "«Правда» (Москва)",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Сборники сказов"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0039",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0039.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0039_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "Л. Скорино. Павел Петрович Бажов",
        "page": 3
      },
      {
        "title": "Далевое глядельце",
        "page": 6
      },
      {
        "title": "Старых гор подаренье",
        "page": 14
      },
      {
        "title": "Рудяной перевал",
        "page": 23
      },
      {
        "title": "Аметистовое дело",
        "page": 32
      },
      {
        "title": "Золотоцветень горы",
        "page": 39
      },
      {
        "title": "Не та цапля",
        "page": 47
      },
      {
        "title": "Живой огонек",
        "page": 55
      }
    ]
  },
  {
    "id": "B-0038",
    "title": "Сысерть рабочая. Из истории уральских заводов",
    "authors": [
      "Коллектив авторов"
    ],
    "year": 1964,
    "publisher": "Свердловское книжное издательство",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Очерки",
      "Статьи"
    ],
    "annotation": "Сборник очерков и документальных материалов по истории Сысертского машиностроительного завода. Книга освещает этапы становления завода, трудовые традиции сысертских рабочих, их вклад в индустриализацию Урала.",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0038",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0038.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0038_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "Л. Нецветаев - Рабочий со дня рождения",
        "page": 5
      },
      {
        "title": "В. Еремин - Дальнее и близкое",
        "page": 15
      },
      {
        "title": "Н. Феофанов - Под красным знаменем",
        "page": 37
      },
      {
        "title": "П. Григорьев - Выстрела не последовало ",
        "page": 52
      },
      {
        "title": "П. Феофанов - Оружие в бою ",
        "page": 54
      },
      {
        "title": "Ю. Антропова — Безвинная кровь",
        "page": 63
      },
      {
        "title": "П. Зубакин - Крутой перевал ",
        "page": 69
      },
      {
        "title": "А. Печерских - С Лениным в сердце ",
        "page": 80
      },
      {
        "title": "Н. Клевакина - Красные косынки ",
        "page": 82
      },
      {
        "title": "Т. Лысова, Ф. Баталов, В. Кузнецов - Традиции юных",
        "page": 86
      },
      {
        "title": "А. Григорьев - Не та почва ",
        "page": 93
      },
      {
        "title": "И. Гофман, А. Пермяков - Завод меняет профессию ",
        "page": 98
      },
      {
        "title": "А. Белоусова - На заводе, как в бою ",
        "page": 105
      },
      {
        "title": "Н. Ярославцев - Живые легенды ",
        "page": 110
      },
      {
        "title": "Б. Вахрамеев - Твердой поступью ",
        "page": 117
      },
      {
        "title": "А. Аношкин - Для тебя, человек! ",
        "page": 128
      },
      {
        "title": "А. Ермолаев - С рубежа на рубеж",
        "page": 139
      },
      {
        "title": "А. Герман - Союз науки и труда ",
        "page": 148
      },
      {
        "title": "М. Белопашцев - Товарищи, которыми гордишься ",
        "page": 154
      },
      {
        "title": "В. Пьянков - Источник вдохновения ",
        "page": 163
      },
      {
        "title": "Н. Орлов - Песня о гидромаше  ",
        "page": 170
      },
      {
        "title": "Памятные даты из истории Сысертского завода ",
        "page": 171
      },
      {
        "title": "Сысертский завод в политической, исторической и художественной литературе",
        "page": 173
      },
      {
        "title": "От общественной редколлегии ",
        "page": 175
      }
    ]
  },
  {
    "id": "B-0037",
    "title": "В музее В. И. Ленина",
    "authors": [
      "Михалков Сергей Владимирович"
    ],
    "year": 1950,
    "publisher": "Государственное издательство детской литературы Министерства просвещения РСФСР (Москва — Ленинград)",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Поэзия"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0037",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0037.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0037_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0036",
    "title": "Атака",
    "authors": [
      "Константин Боголюбов"
    ],
    "year": 1931,
    "publisher": "Уральское областное издательство (Свердловск — Москва)",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Коллективные литературные сборники"
    ],
    "annotation": "Литературно-художественный сборник Свердловского отделения ЛОКАФ. Редколлегия: К. Боголюбов, Ст. Птицын, Ст. Дятлов.",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0036",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0036.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0036_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0035",
    "title": "Правда",
    "authors": [
      "редакция газеты «Правда»"
    ],
    "year": 1930,
    "publisher": "газета «Правда»",
    "categories": [
      "Периодические издания"
    ],
    "category": "Периодические издания",
    "genres": [
      "Газеты"
    ],
    "annotation": "Подборка газетных материалов «Правды» конца 1920-х — начала 1930-х гг.: очерк о рабочем И. А. Румянцеве (Ижорский завод), «Вешать некому» с карикатурой Ю. Ганфа, обзор театральных постановок Моссовета к Октябрьским дням, материал о Баку. ",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0035",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0035.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0035_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0034",
    "title": "Постановление Президиума Уральского областного исполнительного комитета «О строительстве машинотракторных станций на Урале в 1931 г»",
    "authors": [
      "Президиум Уральского областного исполнительного комитета"
    ],
    "year": 1930,
    "publisher": "Издание Уралоблисполкома (Свердловск, тип. П. П. ОГПУ)",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [
      "Исторические исследования"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0034",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0034.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0034_cover.jpg",
    "processing": false,
    "toc": []
  },
  {
    "id": "B-0033",
    "title": "Поэты второй половины XIX века",
    "authors": [
      "Владимир Павлович Бирюков"
    ],
    "year": 1937,
    "publisher": "Свердловское областное издательство (Свердловск)",
    "categories": [
      "Сборники и собрания сочинений"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Сборники стихотворений"
    ],
    "annotation": "Сборник избранных произведений уральских поэтов второй половины XIX века с краткими био-библиографическими сведениями. Продолжение серии «Литературное наследие Урала». ",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0033",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0033.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0033_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "От составителя",
        "page": 3
      },
      {
        "title": "Уральские поэты (предисловие А. Ладейщикова)",
        "page": 5
      },
      {
        "title": "В. Смольников",
        "page": 10
      },
      {
        "title": "Г. Попов",
        "page": 16
      },
      {
        "title": "П. Селиванов",
        "page": 29
      },
      {
        "title": "Е. Голова (Ушкова)",
        "page": 41
      },
      {
        "title": "Б. Орлов ",
        "page": 50
      },
      {
        "title": "А. Туркин",
        "page": 57
      },
      {
        "title": "Ф. Филимонов",
        "page": 65
      },
      {
        "title": "П. Блиновский",
        "page": 82
      },
      {
        "title": "Н. Казанцев",
        "page": 83
      },
      {
        "title": "К. Большаков",
        "page": 85
      },
      {
        "title": "Некоторые био-библиографические материалы о поэтах Урала второй половины XIX столетия",
        "page": 88
      }
    ]
  },
  {
    "id": "B-0032",
    "title": "Рабочее движение и партия большевиков в 1905 г. на Урале",
    "authors": [
      "Истпарт Уралобкома ВКП(б)"
    ],
    "year": 1930,
    "publisher": "Уральское областное отделение (Свердловск–Москва)",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [
      "Исторические исследования"
    ],
    "annotation": "Сборник материалов Истпарта Уралобкома ВКП(б) к 25-летию революции 1905 г. Освещает рабочее движение и деятельность партии большевиков на Урале в 1905–1906 гг.",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0032",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0032.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0032_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "От Истпарта Уралобкома ВКП(б)",
        "page": 2
      },
      {
        "title": "Вместо введения",
        "page": 3
      },
      {
        "title": "Рабочее движение в 1905 г. на Урале",
        "page": 8
      },
      {
        "title": "Большевики Урала в революции 1905 г.",
        "page": 18
      }
    ]
  },
  {
    "id": "B-0031",
    "title": "Решения 9-й Тобольской окружной конференции",
    "authors": [
      "Союз пищевиков"
    ],
    "year": 1931,
    "publisher": "Тобольск, Райтип, Уралполиграф ",
    "categories": [
      "Научные издания"
    ],
    "category": "Научные издания",
    "genres": [
      "Сборники научных работ"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "1",
    "inventoryNumber": "B-0031",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0031.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0031_cover.jpg",
    "processing": false,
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
      "И.Ф. Антипин"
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0020.pdf",
    "published": false,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0020_cover.jpg",
    "processing": false,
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
      "В.Я. Гебель"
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0019.pdf",
    "published": false,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0019_cover.jpg",
    "processing": false,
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
  },
  {
    "id": "B-0030",
    "title": "Пенсии по социальному страхованию. Сборник законодательных и директив. материалов",
    "authors": [
      "Р. Кац",
      "Н. Сорокин"
    ],
    "year": 1935,
    "publisher": "Типография Профиздата, Москва",
    "categories": [
      "Сборники и собрания сочинений",
      "Справочные издания"
    ],
    "category": "Сборники и собрания сочинений",
    "genres": [
      "Тематические литературные сборники",
      "Коллективные литературные сборники"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0030",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0030.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0030_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "ОДНО ИЗ ГЛАВНЕЙШИХ ЗАВОЕВАНИЙ РАБОЧЕГО КЛАССА",
        "page": 1
      },
      {
        "title": "О социальном страховании. Из постановления ЦК ВКП(б) 28 сентября 1929 г.",
        "page": 10
      },
      {
        "title": "XVI с'езд партии о соцстрахе. Из резолюции XVI с'езда ВКП(б) о задачах профсоюзов в реконструктивный период ",
        "page": 12
      },
      {
        "title": "ПРОФСОЮЗЫ — ХОЗЯЕВА СОЦСТРАХА",
        "page": 13
      },
      {
        "title": "Об объединении Наркомтруда СССР с ВЦСПС. Постановление ЦИК и СНК СССР .",
        "page": 13
      },
      {
        "title": "О порядке слияния Наркомтруда СССР с ВЦСПС. Из постановлений СНК СССР и ВЦСПС 10 сентября 1933 г. ",
        "page": 13
      },
      {
        "title": "О слиянии Наркомтруда СССР с ВЦСПС. Резолюция по докладу т. Шверника на III пленуме ВЦСПС ",
        "page": 14
      },
      {
        "title": "ОРГАНИЗАЦИОННО-МАССОВАЯ РАБОТА",
        "page": 18
      },
      {
        "title": "О функциях профсоюзов и межсоюзных органов в области социального страхования. Постановление президиума ВЦСПС 8 сентября 1933 г.",
        "page": 18
      },
      {
        "title": "Страховой делегат — центральная фигура соцстраха.",
        "page": 20
      },
      {
        "title": "а) Из постановления СНК СССР 10 апреля 1934 г",
        "page": 20
      },
      {
        "title": "б) Из речи т. Шверника на совещании донецких областкомов союзов ",
        "page": 20
      },
      {
        "title": " в) Выплатной пункт и страховой актив (редакционная статья из газеты «Труд») ",
        "page": 21
      },
      {
        "title": "ФИНАНСЫ СОЦСТРАХА",
        "page": 23
      },
      {
        "title": "А. Размер страховых взносов",
        "page": 23
      },
      {
        "title": "О размере взносов на социальное страхование. Постановление ЦИК и СНК СССР 16 февраля 1930 г.",
        "page": 23
      },
      {
        "title": "О мерах содействия строительству рабочих жилищ. Из постановления ЦИК и СНК СССР 30 января 1929 г.",
        "page": 24
      },
      {
        "title": "О предоставлении СССР при НКТ СССР права устанавливать средние расчетные ставки для уплаты взносов на социальное страхование. Постановление СНК СССР 6 августа 1929 г.",
        "page": 25
      },
      {
        "title": "О порядке применения тарифов социального страхования. Постановление секретариата ВЦСПС 27 декабря 1931 г.",
        "page": 25
      },
      {
        "title": "О порядке применения тарифов социального страхования. Из приказа по НКФ СССР 8 января 1935 г. № 23",
        "page": 25
      },
      {
        "title": "О размере страховых взносов. Из положения, утвержденного СССР при НКТ СССР 27 августа 1930 г. № 281 и последовавших изменений и дополнений ",
        "page": 25
      },
      {
        "title": "Перечень общественных культурно-просветительных и хозяйственных организаций, отнесенных к первой категории временного льготного тарифа ",
        "page": 35
      },
      {
        "title": "О частичном страховании на сезонных и временных работах. Из правил, утвержденных СССР при НКТ СССР 21 апреля 1930 г. № 183 ",
        "page": 37
      },
      {
        "title": "О сезонных и временных работах, на которые распространяется частичное страхование. Из перечня, утвержденного постановлением НКТ СССР от 21 апреля 1930 г. № 183, с изменениями, внесенными 23 мая 1930 г.",
        "page": 38
      },
      {
        "title": "О социальном страховании работников совхозов, сельскохозяйственных предприятий, подсобных хозяйств и рыбхозов. Из правил, утвержденных СССР при НКТ СССР 20 сентября 1930 г. № 343 ",
        "page": 41
      },
      {
        "title": "О социальном страховании некоторых категорий учащихся. Из правил, утвержденных СССР при НКТ СССР 1 января 1932 г. № 12 ",
        "page": 42
      },
      {
        "title": "О социальном страховании старателей. Из постановления ЦИК и СНК СССР 27 мая 1934 г. ",
        "page": 42
      },
      {
        "title": "О социальном страховании старателей. Из постановления секретариата ВЦСПС 5 апреля 1934 г.",
        "page": 43
      },
      {
        "title": "О начислении страховых взносов на заработную плату работников, направляемых на работу в отда",
        "page": 44
      },
      {
        "title": "О порядке приема и перечисления средств государственного соцстраха. Циркуляр Госбанка СССР 27 октября 1934 г. № 2613",
        "page": 81
      },
      {
        "title": "Инструкция о порядке приема, распределения и перечисления средств соцстраха ",
        "page": 82
      },
      {
        "title": "Перечень центральных комитетов профсоюзов с указанием единых номеров текущих счетов страховых касс",
        "page": 87
      },
      {
        "title": "О порядке финансирования органов здравоохранения за счет средств соцстраха. Постановление СНК СССР 13 мая 1934 г.",
        "page": 91
      },
      {
        "title": "О технике перечисления средств из касс социального страхования ЦК профсоюзов в бюджеты на цели здравоохранения. Инструкция НКФ СССР, НКЗ РСФСР, ВЦСПС и Госбанка СССР 1 июня 1934 г.",
        "page": 92
      },
      {
        "title": "О финансировании строительства лечебных и профилактических учреждений через Центральный банк коммунального хозяйства и жилищного строительства, республиканские и местные коммунальные банки. Постановление СНК СССР 14 января 1931 г",
        "page": 94
      },
      {
        "title": "ДОГОВОР (заключенный 23 февраля 1935 г. между ВЦСПС и Цекомбанком на финансирование капитального строительства, домов отдыха, местных санаториев и домов для инвалидов труда соцстраха) ",
        "page": 94
      },
      {
        "title": "ДОГОВОР (заключенный 23 февраля 1935 г. между ВЦСПС и Цекомбанком на финансирование капитального строительства, домов отдыха, местных санаториев и домов для инвалидов труда ЦК союзов) ",
        "page": 95
      },
      {
        "title": "V. ПОСОБИЯ ПО ВРЕМЕННОЙ НЕТРУДОСПОСОБНОСТИ И ДОПОЛНИТЕЛЬНЫМ ВИДАМ",
        "page": 97
      },
      {
        "title": "А. Пособия по временной нетрудоспособности",
        "page": 97
      },
      {
        "title": "О социальном страховании. Из постановления ЦИК и СНК СССР 23 июня 1931 г.",
        "page": 97
      },
      {
        "title": "Об изменении правил о пособиях по социальному страхованию. Постановление секретариата ВЦСПС 5 ноября 1933 г",
        "page": 99
      },
      {
        "title": "Положение о пособиях по временной нетрудоспособности. С изменениями, внесенными секретариатом ВЦСПС 5 ноября 1933 г.",
        "page": 99
      },
      {
        "title": "Перечень сезонных работ. Из постановления НКТ СССР 11 октября 1932 г. № 185",
        "page": 109
      },
      {
        "title": "Правила обеспечения по временной нетрудоспособности при отстранении вследствие заразного заболевания от работы в предприятиях по обработке, хранению и продаже пищевых продуктов ",
        "page": 111
      },
      {
        "title": "Список профессий, дающих право на обеспечение по временной нетрудоспособности ",
        "page": 111
      },
      {
        "title": "О льготах для специалистов и техников торгового дела. Постановление НКТ СССР 3 февраля 1932 г. № 22 ",
        "page": 112
      },
      {
        "title": "Правила обеспечения по временной нетрудоспособности квалифицированных работников",
        "page": 113
      },
      {
        "title": "Об отмене максимума пособий по временной нетрудоспособности для некоторых категорий работников искусства и науки. Постановление секретариата ВЦСПС 25 марта 1934 г.",
        "page": 113
      },
      {
        "title": "Таблица размеров пособий по временной нетрудоспособности",
        "page": 114
      },
      {
        "title": "О размерах пособий по временной нетрудоспособности для работников просвещения и здравоохранения. Постановление секретариата ВЦСПС 10 ноября 1934 г.",
        "page": 116
      },
      {
        "title": "Об оплате командировочных служащих и рабочих. Из постановления ЦИК и СНК СССР 14 января 1927 г.",
        "page": 116
      },
      {
        "title": "О порядке назначения и выплаты рабочим и служащим пособий по социальному страхованию. Из временной инструкции, утвержденной секретариатом ВЦСПС 3 ноября 1933 г.",
        "page": 116
      },
      {
        "title": "О порядке назначения пособий по социальному страхованию в отделениях и фермах совхозов. Постановление секретариата ВЦСПС 1 июня 1934 г. ",
        "page": 118
      },
      {
        "title": "Об оплате путевых расходов застрахованным, направляемым на спецлечение. Из циркулярного письма Наркомсобеса и НКТ РСФСР 4 февраля 1929 г. ",
        "page": 119
      },
      {
        "title": "Пособия на рождение ребенка",
        "page": 119
      },
      {
        "title": "Правила о пособиях на рождение ребенка. С изменениями, внесенными постановлением секретариата ВЦСПС 5 ноября 1933 г. ",
        "page": 119
      },
      {
        "title": "О порядке назначения и выплаты рабочим и служащим пособий по социальному страхованию. Из временной инструкции, утвержденной секретариатом ВЦСПС 3 ноября 1933 г. ",
        "page": 123
      },
      {
        "title": "Правила о пособиях на погребение. С изменениями, внесенными постановлением ВЦСПС 5 ноября 1933 г.",
        "page": 123
      },
      {
        "title": "О порядке назначения и выплаты рабочим и служащим пособий по социальному страхованию. Из временной инструкции, утвержденной секретариатом ВЦСПС 3 ноября 1933 г. ",
        "page": 126
      },
      {
        "title": "Г. Пособия отдельным категориям застрахованных",
        "page": 126
      },
      {
        "title": "Положение о льготах для лиц, работающих в отдаленных местностях Союза ССР, за исключением крупных городов Сибири. Постановление ЦИК и СНК СССР 12 августа 1930 г.",
        "page": 126
      },
      {
        "title": "Положение о льготах для лиц, работающих на Крайнем Севере РСФСР. Из постановления ВЦИК и СНК РСФСР 10 мая 1932 г. ",
        "page": 126
      },
      {
        "title": "О порядке обеспечения работников учреждений СССР за границей. Из инструкции НКТ СССР 3 апреля 1931 г. № 83 (стенограммы, изменения, внесенные секретариатом ВЦСПС 11 февраля 1934 г.) ",
        "page": 126
      },
      {
        "title": "О социальном страховании старателей. Из постановления секретариата ВЦСПС 5/IV 1934 г.",
        "page": 127
      },
      {
        "title": "VI. ПЕНСИИ",
        "page": 128
      },
      {
        "title": "А. Пенсии по инвалидности, по старости и по случаю потери кормильца",
        "page": 128
      },
      {
        "title": "Положение о пенсиях и пособиях по социальному страхованию. Из постановления ЦИК и СНК СССР 13 февраля 1930 г.",
        "page": 128
      },
      {
        "title": "О социальном страховании. Из постановления ЦИК и СНК СССР 23 июня 1931 г.",
        "page": 132
      },
      {
        "title": "Об улучшении пенсионного обеспечения по инвалидности, по случаю потери кормильца и по старости. Постановление СНК СССР 22 ноября 1938 г. № 267",
        "page": 133
      },
      {
        "title": "Временный список вредных профессий, дающих право на пенсию по инвалидности, по случаю потери кормильца и по старости. Постановление НКТ СССР 3 апреля 1932 г. № 47 ",
        "page": 136
      },
      {
        "title": "Таблица размеров пенсий",
        "page": 138
      },
      {
        "title": "Об отнесении машинистов под'емных машин на шахтах к вредным профессиям при назначении пенсии. Постановление секретариата ВЦСПС 17 ноября 1934 г.",
        "page": 140
      },
      {
        "title": "Об отнесении некоторых профессий к вредным профессиям при назначении пенсии. Постановление секретариата ВЦСПС 11 января 1935 г. ",
        "page": 140
      },
      {
        "title": "О порядке применения правил пенсионирования, утвержденных СССР 29 февраля 1932 г. Из циркуляра Цусстраха 7 июня 1932 г. № 113 ",
        "page": 140
      },
      {
        "title": "Об обеспечении в порядке социального страхования по инвалидности и по случаю потери кормильца. Из правил, утвержденных СССР при НКТ СССР 4 июля 1928 г.",
        "page": 142
      },
      {
        "title": "Инструкция по применению списков профессиональных заболеваний. Утверждено СССР при НКТ СССР 4 января 1929 г.",
        "page": 154
      },
      {
        "title": "Список профессиональных заболеваний ",
        "page": 155
      },
      {
        "title": "Об обеспечении в порядке социального страхования по старости. Из правил, утвержденных СССР при НКТ СССР 23 мая 1929 г.",
        "page": 157
      },
      {
        "title": "Список должностей, дающих право на пенсию по старости наравне с рабочими ",
        "page": 161
      },
      {
        "title": "Б. Пенсии за выслугу лет",
        "page": 162
      },
      {
        "title": "О порядке применения постановления ЦИК и СНК СССР 3 июля 1929 г. о пенсионном обеспечении работников просвещения за выслугу лет. Инструкция НКТ СССР 11 августа 1929 г. № 377 ",
        "page": 162
      },
      {
        "title": "О пенсионном обеспечении работников просвещения. Раз'яснение Цусстраха 17 марта 1932 г. № 33128",
        "page": 166
      },
      {
        "title": "О пенсионном обеспечении работников просвещения. Из раз'яснения Цусстраха 20 апреля 1932 г. № 5120 ",
        "page": 166
      },
      {
        "title": "О порядке применения постановления ЦИК и СНК СССР 25 сентября 1929 г. о пенсионном обеспечении медицинских и ветеринарных работников в сельских местностях и рабочих поселках за выслугу лет. Инструкция НКТ СССР 3 ноября 1929 г. № 348 ",
        "page": 166
      },
      {
        "title": "О порядке применения постановления ЦИК и СНК СССР 23 июля 1930 г. о пенсионном обеспечении за выслугу лет агрономов, работающих в качестве участковых агрономов в сельскохозяйственных местностях. Постановление НКТ СССР 22 сентября 1930 г.",
        "page": 169
      },
      {
        "title": "Об обеспечении летно-под'емного состава гражданского воздушного флота пенсиями за выслугу лет. Постановление ЦИК и СНК СССР 17 октября 1933 г",
        "page": 169
      },
      {
        "title": "В. Пенсии героям труда",
        "page": 170
      },
      {
        "title": "О героях труда. Из постановления ЦИК и СНК СССР 27 июля 1927 г.",
        "page": 170
      },
      {
        "title": "О порядке назначения пенсий героям труда и членам семей умерших и безвестно отсутствующих героев труда. Инструкция СССР при НКТ СССР 10 мая 1928 г. № 327",
        "page": 171
      },
      {
        "title": "Г. Персональные пенсии",
        "page": 172
      },
      {
        "title": "Положение об обеспечении персональными пенсиями лиц, имеющих исключительные заслуги перед революцией и государством. Постановление ВЦИК и СНК РСФСР 20 мая 1930 г. ",
        "page": 172
      },
      {
        "title": "Д. Постановления и распоряжения по отдельным вопросам пенсионного обеспечения",
        "page": 176
      },
      {
        "title": "Исчисление стажа",
        "page": 176
      },
      {
        "title": "О зачете в стаж работы времени службы в рядах РККА. Постановление СССР при НКТ СССР 29 февраля 1932 г. № 46 .",
        "page": 176
      },
      {
        "title": "О порядке исчисления стажа бывшим членам промысловых артелей и о порядке выдачи им пособий и пенсий. Постановление СССР при НКТ СССР 29 февраля 1932 г. № 68",
        "page": 176
      },
      {
        "title": "О применении постановления ЦИК и СНК СССР 15 ноября 1932 г. об увольнении за прогул без уважительных причин. Из инструкции НКТ СССР 26 ноября 1932 г., одобренной СНК СССР",
        "page": 177
      },
      {
        "title": "О должностях, время службы на которых до Октябрьской революции и при контрреволюционных правительствах не засчитывается в стаж работы по найму для получения пенсии в порядке социального страхования. Циркуляр НКТ СССР 25 апреля 1931 г. № 83",
        "page": 177
      },
      {
        "title": "О порядке исчисления стажа при назначении пенсии за выслугу лет работникам просвещения. Раз'яснение Цекпроса 26 января 1934 г.",
        "page": 178
      },
      {
        "title": "О порядке выдачи органами Наркомпроса работникам просвещения удостоверений о стаже их работы в культурно-просветительных учреждениях. Из циркуляра Наркомпроса РСФСР 4 мая 1925 г. № 32955/139/1424 ",
        "page": 178
      },
      {
        "title": "Минимальные размеры пенсий, надбавки к пенсиям и перерасчет пенсий",
        "page": 179
      },
      {
        "title": "О повышении минимальных размеров пенсий для рабочих инвалидов I и II групп. Постановление СССР при НКТ СССР 29 февраля 1932 г. № 48 ",
        "page": 179
      },
      {
        "title": "О порядке начисления пенсий низкооплачиваемым пенсионерам. Постановление секретариата ВЦСПС 1 июня 1934 г.",
        "page": 179
      },
      {
        "title": "Об учете заработков работающих пенсионеров, у которых заработная плата повысилась с 1 января 1934 г. Из постановления СНК СССР и ЦК ВКП(б). Разъяснение Бюро соцстраха ВЦСПС",
        "page": 180
      },
      {
        "title": "О повышении пенсий по социальному страхованию в связи с отменой карточек на хлеб, муку и крупу. Постановление секретариата ВЦСПС 7 января 1935 г. .",
        "page": 180
      },
      {
        "title": "О перерасчете пенсий. Разъяснение Цусстраха 17 августа 1933 г. № 34044 ",
        "page": 181
      },
      {
        "title": "Назначение пенсий",
        "page": 181
      },
      {
        "title": "О порядке назначения пенсий профорганизациям по социальному страхованию. Постановление секретариата ВЦСПС 9 ноября 1934 г.",
        "page": 181
      },
      {
        "title": "О передаче назначения пенсий межсоюзным организациям. Постановление секретариата ВЦСПС 16 февраля 1934 г",
        "page": 182
      },
      {
        "title": "Выплата пенсий",
        "page": 182
      },
      {
        "title": "Об обращении на пенсии взысканий по алиментам. Из Гражданско-процессуального кодекса РСФСР",
        "page": 182
      },
      {
        "title": "О порядке удержания алиментов из сумм пенсий. Из инструкции НКФ РСФСР о порядке исполнения судебных решений",
        "page": 183
      },
      {
        "title": "О порядке удержания с лиц, получающих пенсию, излишне выплаченных органами соцстраха. Циркуляр НКФ РСФСР № 86 и НКТ РСФСР № 139 7 июня 1929 г.",
        "page": 183
      },
      {
        "title": "О порядке выдачи пособий и пенсий, возвращаемых невостребованными. Из постановления ВССПС при НКТ РСФСР 25 февраля 1926 г. ",
        "page": 183
      },
      {
        "title": "О порядке выдачи пенсий, оставшихся недополученными к моменту смерти получателя. Разъяснение НКФ РСФСР и НКТ РСФСР 5 сентября 1928 г. ",
        "page": 184
      },
      {
        "title": "Обеспечение отдельных категорий застрахованных",
        "page": 184
      },
      {
        "title": "Общее положение об орденах СССР. Постановление ЦИК и СНК СССР 30 апреля 1930 г. .",
        "page": 184
      },
      {
        "title": "О правах и преимуществах лиц, награжденных орденами РСФСР. Из постановления ВЦИК и СНК РСФСР 20 марта 1931 г.",
        "page": 184
      },
      {
        "title": "О минимальных размерах пенсий инвалидам I и II групп и семьям красноармейцев и лиц начальствующего состава, а также их семьям. Постановление СССР при НКТ СССР 27 августа 1932 г. № 185 ",
        "page": 184
      },
      {
        "title": "О льготах для подземных рабочих и ИТР угольной промышленности в области обеспечения по социальному страхованию. Из постановления СССР при НКТ СССР 20 июня 1933 г. № 32 ",
        "page": 185
      },
      {
        "title": "О порядке исчисления пенсий двадцатипятитысячникам. Раз'яснение Цусстраха 27 августа 1932 г. ",
        "page": 185
      },
      {
        "title": "Положение о льготах для лиц, работающих в отдаленных местностях Союза ССР и вне крупных городов и поселений. Из постановления ЦИК и СНК СССР 12 августа 1930 г",
        "page": 185
      },
      {
        "title": "Положение о льготах для лиц, работающих на Крайнем Севере РСФСР. Из постановления ВЦИК и СНК РСФСР 10 мая 1932 ",
        "page": 185
      },
      {
        "title": "О льготах для работников Главного управления Северного морского пути, работающих за полярным кругом. Из постановления СНК СССР 7 июня 1933 г",
        "page": 186
      },
      {
        "title": "О социальном страховании старателей. Из постановления секретариата ВЦСПС 5 апреля 1934 г.",
        "page": 186
      },
      {
        "title": "Правила о социальном страховании некоторых категорий учащихся. Утверждено СССР при НКТ СССР 1 января 1932 г. (в извлечении)",
        "page": 186
      },
      {
        "title": "Об инвалидах-слепых. Разъяснение Бюро соцстраха ВЦСПС 9 сентября 1934 г. № С—270—3 . ",
        "page": 187
      },
      {
        "title": "О пенсиях иностранным рабочим. Из циркуляра Цусстраха 25 мая 1932 г. № 128—33 ",
        "page": 187
      },
      {
        "title": "Разные постановления",
        "page": 187
      },
      {
        "title": "О порядке постановления пропущенного срока обращения за пенсией. Из постановления ВССПС при НКТ РСФСР 23 февраля 1929 г. ",
        "page": 187
      },
      {
        "title": "О применении ст. 96 правил обеспечения по инвалидности и по случаю потери кормильца. Разъяснение Цусстраха ",
        "page": 188
      },
      {
        "title": "О мероприятиях по укреплению предохранительного режима в строительных учреждениях. Из постановления НКТ СССР 21 мая 1931 г. № 117 .",
        "page": 188
      },
      {
        "title": "О порядке лишения пенсий, выдаваемых органами социального страхования. Инструкция ВССПС при НКТ РСФСР 25 декабря 1930 г. № 15",
        "page": 188
      },
      {
        "title": "О неполучении ссуд споров, касающихся вопросов назначения и выплаты пособий по соцстраху. Разъяснение пленума Верховуда 20 мая 1930 г., протокол № 7",
        "page": 190
      },
      {
        "title": "VII. ТРУДОВАЯ ЭКСПЕРТИЗА И ТРУДОУСТРОЙСТВО",
        "page": 191
      },
      {
        "title": "Положение о Врачебно-трудовых экспертных комиссиях (ВТЭК). Утверждено секретариатом ВЦСПС 7 декабря 1933 г. ",
        "page": 191
      },
      {
        "title": "О порядке определения инвалидности. Из постановления секретариата ВЦСПС 15 марта 1934 г. ",
        "page": 194
      },
      {
        "title": "Об обслуживании контингента военведа, органов социального обеспечения, промкооперации и специально-трудовых учреждений врачебно-трудовыми экспертными комиссиями. Постановление секретариата ВЦСПС 15 февраля 1934 г. ",
        "page": 194
      },
      {
        "title": "О пособиях на время болезни рабочим и служащим с ограниченной трудоспособностью. Постановление СССР при НКТ СССР 26 июля 1932 г. № 173",
        "page": 194
      },
      {
        "title": "О пособиях для рабочих, проходящих переквалификацию в практикумах беркутских трудовых профилакториях в целях предупреждения инвалидности. Постановление секретариата ВЦСПС 13 октября 1934 г. ",
        "page": 195
      },
      {
        "title": "О трудовом устройстве и обучении инвалидов труда, порвавших связь с производством. Письмо Бюро соцстраха ВЦСПС № С4/2352 и НКСО РСФСР № 52—6 26 марта 1934 г. ",
        "page": 197
      },
      {
        "title": "VIII. ВРАЧЕБНЫЙ И ТОВАРИЩЕСКИЙ КОНТРОЛЬ И МЕДИЦИНСКАЯ ПОМОЩЬ",
        "page": 198
      },
      {
        "title": "О контроле страховых касс над освобождением от работы по временной нетрудоспособности и постановкой медицинско-профилактической и социально-бытовой помощи. Инструкция СССР при НКТ СССР 11 февраля 1932 г. № 1341/60",
        "page": 198
      },
      {
        "title": "О возложении на врачей касс инспекции и врачебного контроля функции санитарных инспекторов и доверенных врачей. Из постановления секретариата ВЦСПС 13 марта 1934 г. Протокол № 98, п. 4249 .",
        "page": 203
      },
      {
        "title": "О мероприятиях по борьбе с прогулами и необоснованной выдачей больничных листков и медицинских справок. Циркуляр НКТ и НКЗдрава РСФСР 13 декабря 1932 г. ",
        "page": 203
      },
      {
        "title": "Положение о рабочем товарищеском контроле. Утверждено Цусстрахом и ВЦСПС ",
        "page": 204
      },
      {
        "title": "Положение о работе страхового врача выплатного пункта. Утверждено Цусстрахом ",
        "page": 205
      },
      {
        "title": "Медико-санитарное обслуживание рабочих на производстве. Резолюция Всесоюзного совещания край, обл., гор. райздравов и заведующих облздравотделами 1934 г., одобренная наркомом здравоохранения 1 сентября 1934 г. ",
        "page": 206
      },
      {
        "title": "О группах содействия здравоохранению на предприятиях. Положение Наркомздрава и ВЦСПС ",
        "page": 209
      },
      {
        "title": "IX. ОБСЛУЖИВАНИЕ ДЕТЕЙ ЗАСТРАХОВАННЫХ",
        "page": 211
      },
      {
        "title": "О социальном страховании. Из постановления ЦИК и СНК СССР 23 июня 1931 г.",
        "page": 211
      },
      {
        "title": "О мероприятиях по улучшению работы профсоюзов по детским учреждениям. Из постановления секретариата ВЦСПС 26 декабря 1932 г.",
        "page": 211
      },
      {
        "title": "О ясельном обслуживании детей в городах, промышленных центрах и рабочих поселках. Из постановления ВЦИК и СНК РСФСР 27 сентября 1932 г. ",
        "page": 212
      },
      {
        "title": "Об обязательных взносах промышленных предприятий на содержание детских яслей и детских садов. Постановление СНК СССР 21 октября 1933 г.",
        "page": 214
      },
      {
        "title": "Об обязательных взносах промышленных предприятий на содержание детских яслей и детских садов. Инструкция НКФ СССР и ВЦСПС 2 января 1934 г. .",
        "page": 214
      },
      {
        "title": "Об отчислениях на содержание детских яслей и детских садов по предприятиям республиканского и местного значения, находящимся на территории РСФСР. Соглашение Наркомпроса РСФСР и ВЦСПС 19 марта 1934 г. ",
        "page": 216
      },
      {
        "title": "Об оплате низкооплачиваемыми рабочими и служащими содержания детей в дошкольных учреждениях. Постановление СНК РСФСР 14 июня 1934 г. ",
        "page": 216
      },
      {
        "title": "О порядке отбора, формирования и подготовки детей к маршруту дальних экскурсий. Циркуляр Бюро соцстраха ВЦСПС и ЦДЭТС ",
        "page": 216
      },
      {
        "title": "X. ДОМА ОТДЫХА, КУРОРТЫ, САНАТОРИИ",
        "page": 218
      },
      {
        "title": "О социальном страховании. Из постановления ЦИК и СНК СССР 23 июня 1931 г.",
        "page": 218
      },
      {
        "title": "Положение о санаторно-курортно-отборочных комиссиях органов здравоохранения. Утверждено Наркомздравом СССР 10 сентября 1931 г. № 150—МВ ",
        "page": 218
      },
      {
        "title": "О порядке предоставления отпусков трудящимся застрахованным, служащим на курорты и в санатории. Постановление СНК СССР 25 августа 1931 г.",
        "page": 220
      },
      {
        "title": "О порядке предоставления страховыми органами отпусков служащим на санаторно-курортное лечение. Инструкция НКТ СССР 6 февраля 1932 г. ",
        "page": 221
      },
      {
        "title": "Разъяснение Цусстраха к инструкции о порядке предоставления страховыми органами отпусков служащим на санаторно-курортное лечение (20 мая 1933 г.)",
        "page": 221
      },
      {
        "title": "О порядке предоставления отпусков служащим на санаторно-курортное лечение. Постановление ВЦСПС 29 июня 1934 г.",
        "page": 222
      },
      {
        "title": "О привлечении частично средств больных и отдыхающих к оплате проезда в дома отдыха и санатории и курорты. Из постановления секретариата ВЦСПС 22 марта 1933 г.",
        "page": 222
      },
      {
        "title": "Об оплате путевок в местные санатории и дома отдыха. Постановление секретариата ВЦСПС 31 мая 1934 г. ",
        "page": 222
      },
      {
        "title": "Об установлении порядка возмещения союзами за приобретенные ими путевки в дома отдыха и санатории. Постановление секретариата ВЦСПС 17 ноября 1934 г. ",
        "page": 223
      },
      {
        "title": "О порядке распределения, учета и выдачи путевок в дома отдыха, санатории и курорты. Из инструкции, утвержденной ВЦСПС 15 февраля 1933 г. ",
        "page": 223
      },
      {
        "title": "Список трудящихся, направляемых на курорты, в санатории, здравницы и дома отдыха ",
        "page": 224
      },
      {
        "title": "Об обслуживании санаторно-курортным лечением военнослужащих начсостава. Циркуляр ВЦСПС 21 декабря 1929 г.",
        "page": 225
      },
      {
        "title": "О контроле за распределением путевок. Из постановления президиума ВЦСПС 27 февраля 1933 г. ",
        "page": 225
      },
      {
        "title": "О возвращении обратно с курортов незаконно пользующихся рабочими путевками. Постановление ВЦСПС 1 октября 1933 г.",
        "page": 226
      }
    ]
  },
  {
    "id": "B-0029",
    "title": "Повесть о великом физиологе",
    "authors": [
      "Александр Николаевич Студитский"
    ],
    "year": 1949,
    "publisher": "Государственное издательство Детской Литературы Министерства Просвещения РСФСР. Москва. Ленинград",
    "categories": [
      "Художественная литература"
    ],
    "category": "Художественная литература",
    "genres": [
      "Повести",
      "Детские произведения",
      "Биографии"
    ],
    "annotation": "",
    "rack": "6",
    "shelf": "2",
    "inventoryNumber": "B-0029",
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0029.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0029_cover.jpg",
    "processing": false,
    "toc": [
      {
        "title": "ЧАСТЬ ПЕРВАЯ. КЛАССИК ЕСТЕСТВОЗНАНИЯ. Свет из окна",
        "page": 3
      },
      {
        "title": "Рязанский семинарист ",
        "page": 7
      },
      {
        "title": "В Петербурге ",
        "page": 12
      },
      {
        "title": "Рефлексы, всюду рефлексы!..",
        "page": 16
      },
      {
        "title": "Тайны сердца ",
        "page": 25
      },
      {
        "title": "Первые шаги",
        "page": 31
      },
      {
        "title": "Его дорога",
        "page": 34
      },
      {
        "title": "Тайны сердца",
        "page": 25
      },
      {
        "title": "Первые шаги ",
        "page": 31
      },
      {
        "title": "Его дорога",
        "page": 34
      },
      {
        "title": "На распутье",
        "page": 41
      },
      {
        "title": "«Собака должна жить...»",
        "page": 47
      },
      {
        "title": "За рубежом ",
        "page": 54
      },
      {
        "title": "Окно в тайники пищеварения ",
        "page": 58
      },
      {
        "title": "Мнимое кормление ",
        "page": 63
      },
      {
        "title": "Зеркало желудка",
        "page": 68
      },
      {
        "title": "«Ум» пищеварительных желез ",
        "page": 77
      },
      {
        "title": "Цена аппетита ",
        "page": 85
      },
      {
        "title": "У порога последней из тайн ",
        "page": 91
      },
      {
        "title": "За порогом ",
        "page": 97
      },
      {
        "title": "В царстве сознания",
        "page": 105
      },
      {
        "title": "ЧАСТЬ ВТОРАЯ. ВЕЛИКИЙ МАТЕРИАЛИСТ",
        "page": 110
      },
      {
        "title": "Окно во внутренний мир ",
        "page": 110
      },
      {
        "title": "Законы временных связей",
        "page": 117
      },
      {
        "title": "Орган условных рефлексов",
        "page": 130
      },
      {
        "title": "Анализ мира ",
        "page": 138
      },
      {
        "title": "Великий материалист ",
        "page": 144
      },
      {
        "title": "Башня молчания",
        "page": 151
      },
      {
        "title": "Мечта ",
        "page": 160
      },
      {
        "title": "Преображенный мир",
        "page": 169
      },
      {
        "title": "Клинника на Лопухинской ",
        "page": 176
      },
      {
        "title": "Борьба продолжается",
        "page": 188
      },
      {
        "title": "Бессмертие",
        "page": 196
      }
    ]
  },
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0028.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0028_cover.jpg",
    "processing": false,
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0027.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0027_cover.jpg",
    "processing": false,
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0026.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0026_cover.jpg",
    "processing": false,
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0025.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0025_cover.jpg",
    "processing": false,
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
    "pdfUrl": "https://storage.yandexcloud.net/bazhov-library-files/scanned-books/B-0024.pdf",
    "published": true,
    "ocrUrl": "",
    "coverUrl": "https://storage.yandexcloud.net/bazhov-library-files/books/B-0024_cover.jpg",
    "processing": false,
    "toc": []
  }
];
