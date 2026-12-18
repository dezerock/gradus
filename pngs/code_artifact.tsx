import React, { useState, useMemo, useEffect, useRef } from 'react';

// --- 52 НАУЧНО ОБОСНОВАННЫХ И ПРОВЕРЕННЫХ МИКРО-ПОДСКАЗКИ ---
const MICRO_TIPS = [
  'Выпей 400 мл воды за 30 минут до старта',
  'Плотный ужин с белком замедлит пик в два раза',
  'Запивай каждый шот стаканом чистой воды без газа',
  'Избегай газировки — CO₂ ускоряет всасывание на 35%',
  'Тёмный алкоголь содержит больше сивушных масел',
  'Ложка оливкового масла замедлит опорожнение желудка',
  'Не мешай зерновые спирты с виноградными напитками',
  'Витамин B1 перед сном защитит нервную систему',
  'Кофе маскирует сонливость, но усиливает обезвоживание',
  'Делай паузу минимум 40 минут между порциями',
  'Сладкие коктейли бьют по печени и поджелудочной',
  'Перед сном выпей 500 мл воды с электролитами',
  'Янтарная кислота ускоряет распад ацетальдегида',
  'Не пей натощак — спирт мгновенно бьёт в кровь',
  'Мясные и рыбные блюда дольше задерживают этанол',
  'Прозрачный алкоголь даёт меньше утренней боли',
  'Чередуй один бокал алкоголя со стаканом воды',
  'Свежий воздух ускоряет газообмен и выведение паров',
  'Не запивай крепкое шампанским или колой',
  'Квашеная капуста и рассол восполняют натрий и калий',
  'Аспирин нельзя мешать со спиртом — риск для желудка',
  'Парацетамол токсичен для печени вместе с этанолом',
  'Картофель и сложные углеводы держат уровень глюкозы',
  'Печень перерабатывает лишь ~10 г чистого спирта в час',
  'Энергетики с алкоголем опасны для сердечного ритма',
  'Лимон и витамин C поддерживают антиоксидантную защиту',
  'Выбирай один тип напитка на весь вечер',
  'Тёплое помещение ускоряет кровоток и опьянение',
  'Не ложись спать сразу после последней рюмки',
  'Банан или авокадо восполнят потерянный калий',
  'Танины красного вина часто вызывают спазм сосудов',
  'Холодные напитки всасываются чуть медленнее тёплых',
  'Сорбенты работают только до или через 2 часа после еды',
  'Танцы и движение ускоряют метаболизм без перегрузки',
  'Курение усиливает гипоксию и утреннюю головную боль',
  'Не понижай градус после крепких дистиллятов',
  'Сливочные ликёры конфликтуют с кислым вином и пивом',
  'Минералка без газа лучше обычной воды восстанавливает pH',
  'Полноценный сон 7–8 часов критичен для работы печени',
  'Контролируй темп: не более двух стандартных дринков в час',
  'Сыр и творог богаты метионином для защиты гепатоцитов',
  'Избегай дешёвых ароматизированных слабоалкоголок',
  'Зелёный чай с мёдом утром мягко поднимет глюкозу',
  'Контрастный душ утром тонизирует сосуды мозга',
  'Алкоголь блокирует гормон вазопрессин — пей воду заранее',
  'Сладкое закусывание усиливает выброс инсулина',
  'Орехи и авокадо дают полезные жиры без тяжести',
  'Заранее определи свой лимит грамм спирта на пьянку',
  'Каждая лишняя порция откладывает трезвость на 1.5 часа',
  'Куриный бульон утром снимает спазм и питает слизистую',
  'Медленные глотки снижают пиковую концентрацию в крови',
  'Слушай сигналы тела: лёгкое тепло — сигнал притормозить'
];

// --- КАТАЛОГ РЕАЛЬНЫХ НАПИТКОВ СУПЕРМАРКЕТОВ УКРАИНЫ С ВИЗУАЛЬНЫМИ ПАРАМЕТРАМИ ТАРЫ ---
const UA_SUPERMARKET_CATALOG = [
  {
    id: 'obolon_svitle',
    name: 'Оболонь Світле',
    brand: 'Оболонь',
    category: 'beer',
    categoryLabel: 'Пиво / Сидр',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 4.5,
    sugarPer100: 0.4,
    carbonated: true,
    congeners: 'low',
    histamine: false,
    additives: ['Хмелевые смолы', 'Мальтоза'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'can',
      bodyColor: '#059669',
      accentColor: '#fbbf24',
      labelBg: '#ffffff',
      labelText: '#065f46',
      shortTitle: 'ОБОЛОНЬ',
      subTitle: 'СВІТЛЕ 4.5%'
    },
    bioSummary: 'Классический светлый лагер. Низкий уровень сивушных масел, но CO₂ ускоряет всасывание и стимулирует диурез.'
  },
  {
    id: 'lvivske_1715',
    name: 'Львівське 1715',
    brand: 'Carlsberg Ukraine',
    category: 'beer',
    categoryLabel: 'Пиво / Сидр',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 4.7,
    sugarPer100: 0.4,
    carbonated: true,
    congeners: 'low',
    histamine: false,
    additives: ['Солод', 'Хмель'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'beer_bottle',
      bodyColor: '#451a03',
      liquidColor: '#d97706',
      capColor: '#d97706',
      labelBg: '#fef3c7',
      labelText: '#78350f',
      shortTitle: '1715',
      subTitle: 'ЛЬВІВСЬКЕ'
    },
    bioSummary: 'Светлый лагер с чистым профилем брожения. Предсказуемый подъём BAC без резких конгенеровых пиков.'
  },
  {
    id: 'chernihivske_svitle',
    name: 'Чернігівське Світле',
    brand: 'AB InBev Efes',
    category: 'beer',
    categoryLabel: 'Пиво / Сидр',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 4.8,
    sugarPer100: 0.5,
    carbonated: true,
    congeners: 'low',
    histamine: false,
    additives: ['Ячменный солод', 'CO₂'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'can',
      bodyColor: '#f8fafc',
      accentColor: '#dc2626',
      labelBg: '#1e3a8a',
      labelText: '#ffffff',
      shortTitle: 'ЧЕРНІГІВ',
      subTitle: 'СВІТЛЕ'
    },
    bioSummary: 'Умеренная плотность сусла и газация. При объёме более 1.5 л вызывает выраженную блокаду вазопрессина.'
  },
  {
    id: 'corona_extra',
    name: 'Corona Extra',
    brand: 'Grupo Modelo',
    category: 'beer',
    categoryLabel: 'Пиво / Сидр',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 330,
    abv: 4.5,
    sugarPer100: 0.8,
    carbonated: true,
    congeners: 'low',
    histamine: false,
    additives: ['Кукуруза', 'Рис', 'Антиоксидант E300'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'beer_bottle',
      bodyColor: '#fef08a',
      liquidColor: '#eab308',
      capColor: '#1d4ed8',
      labelBg: '#ffffff',
      labelText: '#1e3a8a',
      shortTitle: 'CORONA',
      subTitle: 'EXTRA 4.5%'
    },
    bioSummary: 'Лёгкое кукурузно-солодовое пиво с минимальным содержанием сивушных масел. Один из самых мягких вариантов наутро.'
  },
  {
    id: 'somersby_apple',
    name: 'Somersby Apple',
    brand: 'Carlsberg',
    category: 'beer',
    categoryLabel: 'Пиво / Сидр',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 4.7,
    sugarPer100: 8.5,
    carbonated: true,
    congeners: 'medium',
    histamine: true,
    additives: ['Яблочный концентрат', 'Сахар 42г', 'Сульфиты'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'beer_bottle',
      bodyColor: '#ecfccb',
      liquidColor: '#a3e635',
      capColor: '#4d7c0f',
      labelBg: '#ffffff',
      labelText: '#3f6212',
      shortTitle: 'SOMERSBY',
      subTitle: 'APPLE CIDER'
    },
    bioSummary: 'Содержит ~42 г сахара на 0.5 л и сульфиты яблочного брожения. Сахар + этанол провоцируют утреннюю гипогликемию.'
  },
  {
    id: 'nemiroff_deluxe',
    name: 'Nemiroff De Luxe',
    brand: 'Nemiroff',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['АТБ', 'Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.1,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Спирт «Люкс»', 'Настой липового цвета'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#e0f2fe',
      capColor: '#036bfc',
      labelBg: '#036bfc',
      labelText: '#ffffff',
      shortTitle: 'NEMIROFF',
      subTitle: 'DE LUXE 40%'
    },
    bioSummary: 'Высокая степень очистки от сивушных масел. Похмелье зависит почти исключительно от общего граммажа этанола и дефицита воды.'
  },
  {
    id: 'khortytsa_platinum',
    name: 'Хортиця Платинум',
    brand: 'Global Spirits',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.2,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Спирт «Пшеничная слеза»', 'Ароматный спирт мяты'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#f1f5f9',
      capColor: '#64748b',
      labelBg: '#cbd5e1',
      labelText: '#0f172a',
      shortTitle: 'ХОРТИЦЯ',
      subTitle: 'PLATINUM'
    },
    bioSummary: 'Минимальный уровень конгенеров (0.002 г/л). Низкая токсическая нагрузка побочными спиртами.'
  },
  {
    id: 'kozak_vodka',
    name: 'Козацька Рада Особлива',
    brand: 'Баядера Груп',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.2,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Зерновой спирт', 'Настой сухарей'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#e2e8f0',
      capColor: '#b91c1c',
      labelBg: '#991b1b',
      labelText: '#fef08a',
      shortTitle: 'КОЗАЦЬКА',
      subTitle: 'РАДА 40%'
    },
    bioSummary: 'Классическая украинская водка. При умеренном темпе даёт чистую фармакокинетику без тяжёлых сивушных примесей.'
  },
  {
    id: 'finlandia_vodka',
    name: 'Finlandia Classic',
    brand: 'Brown-Forman',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.0,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Шестирядный ячмень', 'Ледниковая вода'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#f8fafc',
      capColor: '#0284c7',
      labelBg: '#ffffff',
      labelText: '#0369a1',
      shortTitle: 'FINLANDIA',
      subTitle: 'PURE 40%'
    },
    bioSummary: 'Непрерывная дистилляция удаляет практически все конгенеры и метанол. Эталон чистого этанола.'
  },
  {
    id: 'zubrowka_bison',
    name: 'Żubrówka Bison Grass',
    brand: 'CEDC',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 37.5,
    sugarPer100: 1.6,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Экстракт травы зубровки', 'Кумарин'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#dcfce7',
      capColor: '#15803d',
      labelBg: '#f0fdf4',
      labelText: '#14532d',
      shortTitle: 'ŻUBRÓWKA',
      subTitle: '37.5% GRASS'
    },
    bioSummary: 'Мягкая настойка 37.5% с лёгким содержанием природного кумарина. Хорошо переносится в чистом виде.'
  },
  {
    id: 'jack_daniels',
    name: "Jack Daniel's Old No. 7",
    brand: 'Brown-Forman',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.4,
    carbonated: false,
    congeners: 'extreme',
    histamine: true,
    additives: ['Кукурузный дистиллят', 'Высокие сивушные масла', 'Следы метанола'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'square_whiskey',
      bodyColor: '#78350f',
      liquidColor: '#b45309',
      capColor: '#090d16',
      labelBg: '#090d16',
      labelText: '#ffffff',
      shortTitle: 'JACK',
      subTitle: "DANIEL'S No.7"
    },
    bioSummary: 'Теннессийский виски из обожжённых бочек содержит в 30 раз больше сивушных масел, чем водка — главный триггер головной боли.'
  },
  {
    id: 'jameson_whiskey',
    name: 'Jameson Irish Whiskey',
    brand: 'Irish Distillers',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.2,
    carbonated: false,
    congeners: 'medium',
    histamine: false,
    additives: ['Тройная дистилляция', 'Дубовые танины', 'Колер E150a'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#14532d',
      capColor: '#991b1b',
      labelBg: '#fef3c7',
      labelText: '#14532d',
      shortTitle: 'JAMESON',
      subTitle: 'IRISH 40%'
    },
    bioSummary: 'За счёт тройной дистилляции содержит в 2 раза меньше сивушных масел, чем бурбон, но больше, чем водка.'
  },
  {
    id: 'captain_morgan',
    name: 'Captain Morgan Spiced Gold',
    brand: 'Diageo',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 35.0,
    sugarPer100: 2.4,
    carbonated: false,
    congeners: 'high',
    histamine: false,
    additives: ['Тростниковый дистиллят', 'Ванилин', 'Пряности', 'Карамель'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#92400e',
      capColor: '#b91c1c',
      labelBg: '#fef3c7',
      labelText: '#78350f',
      shortTitle: 'CAPTAIN',
      subTitle: 'MORGAN 35%'
    },
    bioSummary: 'Пряный ром сочетает высокую долю тростниковых конгенеров и добавленный сахар. При смешивании с колой даёт двойной удар.'
  },
  {
    id: 'aznauri_brandy',
    name: 'Aznauri 5 зірок',
    brand: 'Global Spirits',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 1.5,
    carbonated: false,
    congeners: 'high',
    histamine: true,
    additives: ['Коньячные спирты 5 лет', 'Дубовый экстракт', 'Карамель'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#7c2d12',
      capColor: '#d97706',
      labelBg: '#1c1917',
      labelText: '#fbbf24',
      shortTitle: 'AZNAURI',
      subTitle: '5 STARS 40%'
    },
    bioSummary: 'Выдержанный коньячный дистиллят богат дубовыми танинами и летучими эфирами. Не рекомендуется мешать с пивом.'
  },
  {
    id: 'jagermeister',
    name: 'Jägermeister',
    brand: 'Mast-Jägermeister',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 35.0,
    sugarPer100: 13.5,
    carbonated: false,
    congeners: 'high',
    histamine: true,
    additives: ['56 растительных экстрактов', 'Сахар 13.5 г/100мл', 'Эфирные масла'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'square_whiskey',
      bodyColor: '#064e3b',
      liquidColor: '#022c22',
      capColor: '#ea580c',
      labelBg: '#fef3c7',
      labelText: '#064e3b',
      shortTitle: 'JÄGER',
      subTitle: 'MEISTER 35%'
    },
    bioSummary: 'Травяной ликёр 35% с высокой плотностью сахара и эфирных масел. Усиливает желчеотделение и ускоряет обезвоживание.'
  },
  {
    id: 'beefeater_gin',
    name: 'Beefeater London Dry Gin',
    brand: 'Pernod Ricard',
    category: 'spirits',
    categoryLabel: 'Крепкое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 40.0,
    sugarPer100: 0.0,
    carbonated: false,
    congeners: 'low',
    histamine: false,
    additives: ['Зерновой ректификат', 'Можжевельник', 'Кориандр'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'square_whiskey',
      bodyColor: '#f1f5f9',
      liquidColor: '#e2e8f0',
      capColor: '#dc2626',
      labelBg: '#dc2626',
      labelText: '#ffffff',
      shortTitle: 'BEEFEATER',
      subTitle: 'GIN 40%'
    },
    bioSummary: 'Сухой лондонский джин без сахара и тяжёлых сивушных масел. Один из наиболее чистых напитков по биохимическому следу.'
  },
  {
    id: 'revo_alco',
    name: 'Revo Alco Energy',
    brand: 'Нові Продукти',
    category: 'rtd',
    categoryLabel: 'Слабоалкоголка',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 8.5,
    sugarPer100: 11.2,
    carbonated: true,
    congeners: 'high',
    histamine: false,
    additives: ['Кофеин (150 мг)', 'Таурин (2000 мг)', 'Гуарана', 'Сахар 56 г'],
    creamOrFat: false,
    caffeineMg: 150,
    visual: {
      shape: 'can',
      bodyColor: '#18181b',
      accentColor: '#eab308',
      labelBg: '#eab308',
      labelText: '#090d16',
      shortTitle: 'REVO',
      subTitle: 'ALCO 8.5%'
    },
    bioSummary: '8.5% спирта + ударная доза кофеина, таурина и 56 г сахара с CO₂. Кофеин маскирует седативный эффект этанола и перегружает сердце.'
  },
  {
    id: 'shake_bora_bora',
    name: 'Shake Bora Bora',
    brand: 'Нові Продукти',
    category: 'rtd',
    categoryLabel: 'Слабоалкоголка',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 330,
    abv: 7.0,
    sugarPer100: 10.5,
    carbonated: true,
    congeners: 'medium',
    histamine: true,
    additives: ['Сахар ~35 г', 'Бензоат натрия E211', 'CO₂'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'beer_bottle',
      bodyColor: '#38bdf8',
      liquidColor: '#0284c7',
      capColor: '#f43f5e',
      labelBg: '#ffffff',
      labelText: '#0369a1',
      shortTitle: 'SHAKE',
      subTitle: 'BORA BORA 7%'
    },
    bioSummary: 'Газированный коктейль с высоким содержанием сахара и консервантов. Ускоряет обезвоживание и провоцирует тяжесть в желудке.'
  },
  {
    id: 'kings_bridge_gin',
    name: "King's Bridge Джин-Тонік",
    brand: 'Нові Продукти',
    category: 'rtd',
    categoryLabel: 'Слабоалкоголка',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 500,
    abv: 7.0,
    sugarPer100: 8.8,
    carbonated: true,
    congeners: 'low',
    histamine: false,
    additives: ['Хинин', 'Сахар 44 г', 'CO₂'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'can',
      bodyColor: '#0f172a',
      accentColor: '#38bdf8',
      labelBg: '#0284c7',
      labelText: '#ffffff',
      shortTitle: 'KINGS',
      subTitle: 'GIN TONIC 7%'
    },
    bioSummary: 'Банка 0.5 л содержит ~28 г чистого спирта (как 70 мл водки) и 44 г сахара, которые пьются как лимонад.'
  },
  {
    id: 'artemivske_brut',
    name: 'Артемівське Біле Брют',
    brand: 'ArtWinery',
    category: 'wine',
    categoryLabel: 'Вино / Игристое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 150,
    abv: 11.5,
    sugarPer100: 1.2,
    carbonated: true,
    congeners: 'medium',
    histamine: true,
    additives: ['Диоксид серы (сульфиты)', 'CO₂'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'wine_bottle',
      bodyColor: '#064e3b',
      capColor: '#fbbf24',
      labelBg: '#ffffff',
      labelText: '#064e3b',
      shortTitle: 'АРТЕМ',
      subTitle: 'BRUT 11.5%'
    },
    bioSummary: 'Классическое игристое брют. Минимум сахара, но пузырьки углекислого газа ускоряют открытие привратника желудка на 30%.'
  },
  {
    id: 'martini_asti',
    name: 'Martini Asti DOCG',
    brand: 'Martini & Rossi',
    category: 'wine',
    categoryLabel: 'Вино / Игристое',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 150,
    abv: 7.5,
    sugarPer100: 9.0,
    carbonated: true,
    congeners: 'medium',
    histamine: true,
    additives: ['Природные сахара муската', 'CO₂', 'Сульфиты'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'wine_bottle',
      bodyColor: '#1e293b',
      capColor: '#e2e8f0',
      labelBg: '#f8fafc',
      labelText: '#0f172a',
      shortTitle: 'MARTINI',
      subTitle: 'ASTI 7.5%'
    },
    bioSummary: 'Игристое с высоким содержанием сахара (9 г/100 мл) и газации. Вызывает быстрый скачок глюкозы и резкое всасывание этанола.'
  },
  {
    id: 'shabo_cabernet',
    name: 'Shabo Classic Каберне',
    brand: 'SHABO',
    category: 'wine',
    categoryLabel: 'Вино / Игристое',
    stores: ['АТБ', 'Сільпо', 'Novus'],
    defaultVol: 150,
    abv: 12.5,
    sugarPer100: 0.3,
    carbonated: false,
    congeners: 'medium',
    histamine: true,
    additives: ['Танины кожицы винограда', 'Гистамины', 'Тирамин'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'wine_bottle',
      bodyColor: '#450a0a',
      capColor: '#991b1b',
      labelBg: '#fef2f2',
      labelText: '#7f1d1d',
      shortTitle: 'SHABO',
      subTitle: 'CABERNET'
    },
    bioSummary: 'Красное сухое вино богато танинами, гистамином и тирамином. У чувствительных людей провоцирует спазм сосудов мозга.'
  },
  {
    id: 'aperol',
    name: 'Aperol Aperitivo',
    brand: 'Campari Group',
    category: 'liqueur',
    categoryLabel: 'Ликёры',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 100,
    abv: 11.0,
    sugarPer100: 24.0,
    carbonated: false,
    congeners: 'medium',
    histamine: true,
    additives: ['Сахар 24 г/100мл', 'Горечь апельсина', 'Хинная кора'],
    creamOrFat: false,
    caffeineMg: 0,
    visual: {
      shape: 'vodka_bottle',
      bodyColor: '#f97316',
      capColor: '#1d4ed8',
      labelBg: '#ffffff',
      labelText: '#ea580c',
      shortTitle: 'APEROL',
      subTitle: '11% BITTER'
    },
    bioSummary: 'Высокая концентрация сахара (24 г/100 мл). В составе Aperol Spritz с игристым вином даёт быстрый подъём сахара и резкое всасывание.'
  },
  {
    id: 'baileys_original',
    name: 'Baileys Original Irish Cream',
    brand: 'Diageo',
    category: 'liqueur',
    categoryLabel: 'Ликёры',
    stores: ['Сільпо', 'Novus', 'Rozetka'],
    defaultVol: 50,
    abv: 17.0,
    sugarPer100: 20.0,
    carbonated: false,
    congeners: 'medium',
    histamine: false,
    additives: ['Молочные сливки', 'Сахар 20 г/100мл', 'Ирландский виски'],
    creamOrFat: true,
    caffeineMg: 5,
    visual: {
      shape: 'wine_bottle',
      bodyColor: '#1c1917',
      capColor: '#d97706',
      labelBg: '#fef3c7',
      labelText: '#451a03',
      shortTitle: 'BAILEYS',
      subTitle: 'IRISH CREAM'
    },
    bioSummary: 'Сливки + 20% сахара + виски. При смешивании с кислым вином или пивом сливки сворачиваются в желудке (риск тошноты).'
  }
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'Все напитки' },
  { id: 'beer', label: 'Пиво / Сидр' },
  { id: 'spirits', label: 'Крепкое' },
  { id: 'wine', label: 'Вино / Игристое' },
  { id: 'rtd', label: 'Слабоалкоголка' },
  { id: 'liqueur', label: 'Ликёры' }
];

const MEAL_OPTIONS = [
  {
    id: 'empty',
    label: 'Натощак (> 4 часов без еды)',
    desc: 'Пик всасывания через 25–30 мин. Максимальный скачок BAC.',
    absorptionMins: 30,
    bioavailability: 1.0,
    badgeColor: 'text-rose-200 bg-rose-500/20 border-rose-400/40'
  },
  {
    id: 'light',
    label: 'Лёгкий перекус (снеки, салат)',
    desc: 'Пик всасывания через ~50 мин. Снижение пика BAC на ~10%.',
    absorptionMins: 50,
    bioavailability: 0.9,
    badgeColor: 'text-amber-200 bg-amber-500/20 border-amber-400/40'
  },
  {
    id: 'heavy',
    label: 'Плотный ужин (мясо, гарнир)',
    desc: 'Пик через ~80 мин, снижение пика BAC на ~22%.',
    absorptionMins: 80,
    bioavailability: 0.78,
    badgeColor: 'text-emerald-200 bg-emerald-500/20 border-emerald-400/40'
  },
  {
    id: 'fatty',
    label: 'Жирная / калорийная еда',
    desc: 'Задержка до ~105 мин, снижение пика BAC на ~28%.',
    absorptionMins: 105,
    bioavailability: 0.72,
    badgeColor: 'text-sky-200 bg-[#036bfc]/25 border-[#036bfc]/50'
  }
];

const SEVERITY_TIERS = [
  {
    tier: 1,
    name: '1. Норм',
    shortDesc: 'Лёгкое расслабление, полный контроль, утро без последствий',
    detail:
      'Концентрация этанола и токсичных метаболитов в пределах безопасной скорости ферментов печени. Утренний дискомфорт маловероятен.',
    color: 'text-emerald-300',
    border: 'border-emerald-400/40',
    bg: 'bg-gradient-to-r from-[#071f3d] via-[#092b4c] to-[#06283d]',
    barColor: 'bg-emerald-400'
  },
  {
    tier: 2,
    name: '2. Не очень',
    shortDesc: 'Заметное опьянение, лёгкая сухость или вялость наутро',
    detail:
      'Умеренная вазодилатация и лёгкая блокада антидиуретического гормона. Возможна утренняя жажда без воды.',
    color: 'text-sky-300',
    border: 'border-[#1e80ff]/50',
    bg: 'bg-gradient-to-r from-[#071c44] via-[#0a2a66] to-[#071f4d]',
    barColor: 'bg-[#1e80ff]'
  },
  {
    tier: 3,
    name: '3. Сомнительное самочувствие',
    shortDesc: 'Нарушение координации, явный похмельный синдром и головная боль',
    detail:
      'Печень не успевает утилизировать ацетальдегид в реальном времени. Высока вероятность сосудистой головной боли утром.',
    color: 'text-amber-300',
    border: 'border-amber-400/45',
    bg: 'bg-gradient-to-r from-[#091c42] via-[#1c264a] to-[#0b1f47]',
    barColor: 'bg-amber-400'
  },
  {
    tier: 4,
    name: '4. Плохо',
    shortDesc: 'Сильная интоксикация, тошнота, «вертолёты», тяжёлый бодун',
    detail:
      'Выраженное угнетение ЦНС, раздражение слизистой желудка и дефицит электролитов. Высокий риск тошноты и тяжёлого похмелья.',
    color: 'text-orange-300',
    border: 'border-orange-400/50',
    bg: 'bg-gradient-to-r from-[#0c1a3e] via-[#2b1e3d] to-[#0d1c42]',
    barColor: 'bg-orange-500'
  },
  {
    tier: 5,
    name: '5. Разъебало',
    shortDesc: 'Критическая перегрузка этанолом и конгенерами, риск провалов памяти',
    detail:
      'Острая алкогольная и конгенеровая интоксикация. Превышен порог ферментативной защиты: риск рвоты и жесточайшего похмелья.',
    color: 'text-rose-300',
    border: 'border-rose-500/55',
    bg: 'bg-gradient-to-r from-[#0e193b] via-[#361838] to-[#0f1b40]',
    barColor: 'bg-rose-500'
  }
];

const SYMPTOMS_LIST = [
  { id: 'headache', label: 'Пульсирующая головная боль / мигрень' },
  { id: 'nausea', label: 'Тошнота / спазм или тяжесть в желудке' },
  { id: 'thirst', label: 'Сильный «сушняк» и обезвоживание' },
  { id: 'weakness', label: 'Слабость, тремор рук, холодный пот' },
  { id: 'heart', label: 'Тахикардия и тревожность («шугняки»)' }
];

const INITIAL_DRINK_RATINGS = [
  { id: 'finlandia_vodka', name: 'Finlandia Classic', score: 9.1, sessions: 4, note: 'Эталон чистого спирта без сивушных масел' },
  { id: 'corona_extra', name: 'Corona Extra', score: 8.9, sessions: 5, note: 'Минимум сивушных масел и лёгкая газация' },
  { id: 'nemiroff_deluxe', name: 'Nemiroff De Luxe', score: 8.4, sessions: 6, note: 'Чистый спирт «Люкс» при соблюдении дозы' },
  { id: 'artemivske_brut', name: 'Артемівське Біле Брют', score: 6.8, sessions: 4, note: 'Мало сахара, но CO₂ ускоряет опьянение' },
  { id: 'shabo_cabernet', name: 'Shabo Classic Каберне', score: 4.9, sessions: 3, note: 'Танины и гистамины часто вызывают головную боль' },
  { id: 'jack_daniels', name: "Jack Daniel's Old No. 7", score: 3.2, sessions: 5, note: 'Высокие сивушные масла дают тяжёлое утро' },
  { id: 'revo_alco', name: 'Revo Alco Energy', score: 1.9, sessions: 4, note: 'Кофеин + таурин + сахар + 8.5% спирта' }
];

const CONGENER_LABELS = {
  low: { text: 'Низкие', color: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30' },
  medium: { text: 'Средние', color: 'text-amber-300 bg-amber-500/15 border-amber-400/30' },
  high: { text: 'Высокие', color: 'text-orange-300 bg-orange-500/15 border-orange-400/30' },
  extreme: { text: 'Экстремальные', color: 'text-rose-300 bg-rose-500/15 border-rose-400/30' }
};

function formatTimeFromOffset(startTimeStr, offsetMinutes) {
  const [hStr, mStr] = startTimeStr.split(':');
  const startTotal = parseInt(hStr || '20', 10) * 60 + parseInt(mStr || '0', 10);
  const currentTotal = (startTotal + Math.round(offsetMinutes)) % (24 * 60);
  const hh = String(Math.floor(currentTotal / 60)).padStart(2, '0');
  const mm = String(currentTotal % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function calculateWatsonTBW(gender, age, heightCm, weightKg) {
  if (gender === 'male') {
    return 2.447 - 0.09156 * age + 0.1074 * heightCm + 0.3362 * weightKg;
  }
  return -2.097 + 0.1069 * heightCm + 0.2466 * weightKg;
}

// --- КАСТОМНАЯ SVG-ИЛЛЮСТРАЦИЯ БУТЫЛКИ / БАНКИ ДЛЯ КАЖДОГО НАПИТКА ---
function DrinkProductGraphic({ visual, size = 'md' }) {
  const v = visual || {
    shape: 'vodka_bottle',
    bodyColor: '#036bfc',
    capColor: '#1e40af',
    labelBg: '#ffffff',
    labelText: '#036bfc',
    shortTitle: 'DRINK',
    subTitle: 'CUSTOM'
  };

  const dims = size === 'lg' ? 'w-16 h-20' : 'w-12 h-16';

  return (
    <svg
      viewBox="0 0 80 112"
      className={`${dims} shrink-0 drop-shadow-[0_6px_12px_rgba(3,107,252,0.28)] select-none`}
    >
      <defs>
        <linearGradient id={`glassShine-${v.shortTitle}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* 1. АЛЮМИНИЕВАЯ БАНКА (Оболонь, Revo, Чернігівське, King's Bridge) */}
      {v.shape === 'can' && (
        <g>
          {/* Верхний ободок и ключ */}
          <rect x="22" y="14" width="36" height="4" rx="2" fill="#cbd5e1" />
          <ellipse cx="40" cy="14" rx="16" ry="2.5" fill="#94a3b8" />
          {/* Корпус банки */}
          <path
            d="M22 18 L58 18 L60 24 L60 96 L56 102 L24 102 L20 96 L20 24 Z"
            fill={v.bodyColor}
          />
          {/* Акцентная полоса */}
          <rect x="20" y="34" width="40" height="48" fill={v.accentColor || '#036bfc'} opacity="0.28" />
          {/* Этикетка */}
          <rect x="21" y="42" width="38" height="34" rx="4" fill={v.labelBg} />
          <text
            x="40"
            y="57"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="8.5"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            {v.shortTitle}
          </text>
          <text
            x="40"
            y="69"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="6"
            fontWeight="700"
            opacity="0.85"
            fontFamily="monospace"
          >
            {v.subTitle}
          </text>
          {/* Нижний ободок */}
          <rect x="24" y="102" width="32" height="3" rx="1.5" fill="#94a3b8" />
          <path
            d="M22 18 L58 18 L60 24 L60 96 L56 102 L24 102 L20 96 L20 24 Z"
            fill={`url(#glassShine-${v.shortTitle})`}
          />
        </g>
      )}

      {/* 2. ПИВНАЯ БУТЫЛКА (Львівське 1715, Corona, Somersby, Shake) */}
      {v.shape === 'beer_bottle' && (
        <g>
          {/* Крышка */}
          <rect x="33" y="6" width="14" height="5" rx="1.5" fill={v.capColor || '#d97706'} />
          {/* Горлышко */}
          <path
            d="M34 11 L46 11 L48 36 C54 41 57 46 57 54 L57 98 C57 101 54 104 50 104 L30 104 C26 104 23 101 23 98 L23 54 C23 46 26 41 32 36 Z"
            fill={v.bodyColor}
          />
          {/* Кольеретка на горлышке */}
          <rect x="33.5" y="21" width="13" height="7" rx="1" fill={v.labelBg} />
          {/* Основная этикетка */}
          <rect x="25" y="56" width="30" height="32" rx="5" fill={v.labelBg} />
          <text
            x="40"
            y="71"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="8"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            {v.shortTitle}
          </text>
          <text
            x="40"
            y="81"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="5.8"
            fontWeight="700"
            fontFamily="monospace"
          >
            {v.subTitle}
          </text>
          <path
            d="M34 11 L46 11 L48 36 C54 41 57 46 57 54 L57 98 C57 101 54 104 50 104 L30 104 C26 104 23 101 23 98 L23 54 C23 46 26 41 32 36 Z"
            fill={`url(#glassShine-${v.shortTitle})`}
          />
        </g>
      )}

      {/* 3. БУТЫЛКА ВОДКИ / РОМА / КОНЬЯКА (Nemiroff, Хортиця, Jameson, Aperol) */}
      {v.shape === 'vodka_bottle' && (
        <g>
          {/* Колпачок */}
          <rect x="33" y="6" width="14" height="9" rx="2" fill={v.capColor || '#036bfc'} />
          {/* Горлышко и плечи */}
          <path
            d="M34 15 L46 15 L46 31 C54 34 58 39 58 46 L58 98 C58 102 55 104 51 104 L29 104 C25 104 22 102 22 98 L22 46 C22 39 26 34 34 31 Z"
            fill={v.bodyColor}
          />
          {/* Этикетка */}
          <rect x="24" y="48" width="32" height="40" rx="4" fill={v.labelBg} />
          <text
            x="40"
            y="66"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="7.8"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            {v.shortTitle}
          </text>
          <text
            x="40"
            y="78"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="5.8"
            fontWeight="700"
            fontFamily="monospace"
          >
            {v.subTitle}
          </text>
          <path
            d="M34 15 L46 15 L46 31 C54 34 58 39 58 46 L58 98 C58 102 55 104 51 104 L29 104 C25 104 22 102 22 98 L22 46 C22 39 26 34 34 31 Z"
            fill={`url(#glassShine-${v.shortTitle})`}
          />
        </g>
      )}

      {/* 4. КВАДРАТНАЯ БУТЫЛКА ВИСКИ / ЛИКЁРА (Jack Daniel's, Jägermeister, Beefeater) */}
      {v.shape === 'square_whiskey' && (
        <g>
          <rect x="33" y="7" width="14" height="9" rx="1.5" fill={v.capColor || '#090d16'} />
          <path
            d="M34 16 L46 16 L47 30 L59 38 L59 100 C59 102.5 57 104 54 104 L26 104 C23 104 21 102.5 21 100 L21 38 L33 30 Z"
            fill={v.bodyColor}
          />
          {/* Уровень напитка внутри */}
          <rect x="23" y="44" width="34" height="58" rx="2" fill={v.liquidColor || v.bodyColor} />
          {/* Фирменная этикетка */}
          <rect
            x="24"
            y="47"
            width="32"
            height="42"
            rx="3"
            fill={v.labelBg}
            stroke={v.labelText}
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <text
            x="40"
            y="65"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="7.8"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            {v.shortTitle}
          </text>
          <text
            x="40"
            y="77"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="5.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            {v.subTitle}
          </text>
          <path
            d="M34 16 L46 16 L47 30 L59 38 L59 100 C59 102.5 57 104 54 104 L26 104 C23 104 21 102.5 21 100 L21 38 L33 30 Z"
            fill={`url(#glassShine-${v.shortTitle})`}
          />
        </g>
      )}

      {/* 5. ВИННАЯ / ШАМПАНСКАЯ БУТЫЛКА (Артемівське, Martini Asti, Shabo, Baileys) */}
      {v.shape === 'wine_bottle' && (
        <g>
          {/* Капсула / фольга */}
          <rect x="34" y="5" width="12" height="18" rx="2" fill={v.capColor || '#fbbf24'} />
          <path
            d="M34 23 L46 23 L48 39 C54 44 57 50 57 58 L57 99 C57 102 54 104 51 104 L29 104 C26 104 23 102 23 99 L23 58 C23 50 26 44 32 39 Z"
            fill={v.bodyColor}
          />
          <rect x="25" y="56" width="30" height="34" rx="3" fill={v.labelBg} />
          <text
            x="40"
            y="71"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="7.8"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            {v.shortTitle}
          </text>
          <text
            x="40"
            y="82"
            textAnchor="middle"
            fill={v.labelText}
            fontSize="5.6"
            fontWeight="700"
            fontFamily="monospace"
          >
            {v.subTitle}
          </text>
          <path
            d="M34 23 L46 23 L48 39 C54 44 57 50 57 58 L57 99 C57 102 54 104 51 104 L29 104 C26 104 23 102 23 99 L23 58 C23 50 26 44 32 39 Z"
            fill={`url(#glassShine-${v.shortTitle})`}
          />
        </g>
      )}
    </svg>
  );
}

// Минималистичный логотип «Градус»
function GradusLogo({ darkText = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-md ${
          darkText
            ? 'bg-gradient-to-br from-[#036bfc] to-[#0248b3] text-white shadow-[#036bfc]/25'
            : 'bg-gradient-to-br from-[#338bff] via-[#036bfc] to-[#0248b3] text-white shadow-[#036bfc]/35'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M12 2.5C12 2.5 5.5 9.8 5.5 14.5C5.5 18.1 8.4 21 12 21C15.6 21 18.5 18.1 18.5 14.5C18.5 9.8 12 2.5 12 2.5Z" />
          <path d="M9 15.5C9.5 17 10.8 18 12.5 18" strokeLinecap="round" />
          <circle cx="16.5" cy="5.5" r="2" />
        </svg>
      </div>
      <span
        className={`text-xl font-extrabold tracking-tight ${
          darkText ? 'text-slate-900' : 'text-white'
        }`}
      >
        Градус
      </span>
    </div>
  );
}

export default function App() {
  // --- ФАЗА 1: ОНБОРДИНГ И БИО-ПРОФИЛЬ ---
  const [appPhase, setAppPhase] = useState('onboarding'); // 'onboarding' | 'generating' | 'app'
  const [onboardingStep, setOnboardingStep] = useState(0); // 0..4
  const [slideDirection, setSlideDirection] = useState('next');
  const [genProgress, setGenProgress] = useState(0);

  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(22);
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(74);

  const touchStartX = useRef(null);
  const mouseStartX = useRef(null);

  // --- ФАЗА 2: ОСНОВНОЕ ПРИЛОЖЕНИЕ ---
  const [activeTab, setActiveTab] = useState('prep'); // 'prep' | 'curve' | 'morning'
  const [sessionMode, setSessionMode] = useState('plan'); // 'plan' | 'live'
  const [startTime, setStartTime] = useState('20:00');
  const [mealType, setMealType] = useState('light');
  const [waterMl, setWaterMl] = useState(300);

  // Плавающие микро-подсказки
  const [tipIndex, setTipIndex] = useState(() => Math.floor(Math.random() * MICRO_TIPS.length));
  const [tipVisible, setTipVisible] = useState(true);

  useEffect(() => {
    if (appPhase !== 'app') return;
    const interval = setInterval(() => {
      setTipVisible(false);
      setTimeout(() => {
        setTipIndex((prev) => {
          let next = Math.floor(Math.random() * MICRO_TIPS.length);
          if (next === prev) next = (prev + 1) % MICRO_TIPS.length;
          return next;
        });
        setTipVisible(true);
      }, 320);
    }, 7000);
    return () => clearInterval(interval);
  }, [appPhase]);

  const cycleNextTip = () => {
    setTipVisible(false);
    setTimeout(() => {
      setTipIndex((prev) => (prev + 1) % MICRO_TIPS.length);
      setTipVisible(true);
    }, 220);
  };

  useEffect(() => {
    if (appPhase !== 'generating') return;
    setGenProgress(0);
    const interval = setInterval(() => {
      setGenProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setAppPhase('app');
          }, 350);
          return 100;
        }
        return prev + 4;
      });
    }, 65);
    return () => clearInterval(interval);
  }, [appPhase]);

  const bioMetrics = useMemo(() => {
    const tbwLiters = Math.max(22, calculateWatsonTBW(gender, age, height, weight));
    const bloodWaterFraction = 0.8065;
    const dynamicWidmarkR = Number((tbwLiters / (weight * bloodWaterFraction)).toFixed(3));
    const ageEnzymeFactor = age > 45 ? 0.92 : age < 21 ? 0.96 : 1.0;
    const baseElimination = gender === 'male' ? 0.16 : 0.145;
    const betaPerHour = Number((baseElimination * ageEnzymeFactor).toFixed(3));
    const liverGramsPerHour = Number((betaPerHour * dynamicWidmarkR * weight).toFixed(1));
    const autoSafeThreshold = Math.round(tbwLiters * 1.15);

    return {
      tbwLiters: Number(tbwLiters.toFixed(1)),
      dynamicWidmarkR,
      betaPerHour,
      liverGramsPerHour,
      autoSafeThreshold
    };
  }, [gender, age, height, weight]);

  const [personalThresholdGrams, setPersonalThresholdGrams] = useState(52);

  useEffect(() => {
    setPersonalThresholdGrams(bioMetrics.autoSafeThreshold);
  }, [bioMetrics.autoSafeThreshold]);

  const goToStep = (targetStep) => {
    if (targetStep < 0) return;
    if (targetStep > 4) {
      setAppPhase('generating');
      return;
    }
    setSlideDirection(targetStep >= onboardingStep ? 'next' : 'prev');
    setOnboardingStep(targetStep);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goToStep(onboardingStep + 1);
      else if (onboardingStep > 0) goToStep(onboardingStep - 1);
    }
    touchStartX.current = null;
  };

  const handleMouseDown = (e) => {
    if (e.target.tagName === 'INPUT' || e.target.closest('button')) return;
    mouseStartX.current = e.clientX;
  };

  const handleMouseUp = (e) => {
    if (mouseStartX.current === null) return;
    const diff = mouseStartX.current - e.clientX;
    if (Math.abs(diff) > 55) {
      if (diff > 0) goToStep(onboardingStep + 1);
      else if (onboardingStep > 0) goToStep(onboardingStep - 1);
    }
    mouseStartX.current = null;
  };

  // Каталог супермаркетов Украины и конструктор
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [inspectedDrink, setInspectedDrink] = useState(UA_SUPERMARKET_CATALOG[0]);
  const [addVolume, setAddVolume] = useState(UA_SUPERMARKET_CATALOG[0].defaultVol);
  const [addOffsetMins, setAddOffsetMins] = useState(0);

  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customName, setCustomName] = useState('Авторский коктейль');
  const [customVol, setCustomVol] = useState(250);
  const [customAbv, setCustomAbv] = useState(12);
  const [customSugar, setCustomSugar] = useState(6);
  const [customCarbonated, setCustomCarbonated] = useState(true);

  const [loggedDrinks, setLoggedDrinks] = useState([
    {
      ...UA_SUPERMARKET_CATALOG.find((d) => d.id === 'obolon_svitle'),
      uid: 101,
      volume: 500,
      offsetMinutes: 0
    },
    {
      ...UA_SUPERMARKET_CATALOG.find((d) => d.id === 'nemiroff_deluxe'),
      uid: 102,
      volume: 50,
      offsetMinutes: 45
    }
  ]);

  const [morningScore, setMorningScore] = useState(5);
  const [selectedSymptoms, setSelectedSymptoms] = useState(['headache', 'thirst']);
  const [drinkRatings, setDrinkRatings] = useState(INITIAL_DRINK_RATINGS);
  const [calibrationApplied, setCalibrationApplied] = useState(false);

  const filteredCatalog = useMemo(() => {
    return UA_SUPERMARKET_CATALOG.filter((item) => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.stores.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const handleInspectDrink = (drink) => {
    setInspectedDrink(drink);
    setAddVolume(drink.defaultVol);
  };

  const handleAddCatalogDrink = (drinkObj = inspectedDrink, customVolOverride = null) => {
    if (!drinkObj) return;
    const volToUse =
      customVolOverride !== null ? customVolOverride : Number(addVolume) || drinkObj.defaultVol;
    const newEntry = {
      ...drinkObj,
      uid: Date.now() + Math.random(),
      volume: volToUse,
      offsetMinutes: Number(addOffsetMins) || 0
    };
    setLoggedDrinks((prev) =>
      [...prev, newEntry].sort((a, b) => a.offsetMinutes - b.offsetMinutes)
    );
    setAddOffsetMins((prev) => prev + 30);
    setCalibrationApplied(false);
  };

  const handleAddCustomDrink = () => {
    const customEntry = {
      id: 'custom_' + Date.now(),
      name: customName.trim() || 'Свой напиток',
      brand: 'Свой рецепт',
      category: 'custom',
      categoryLabel: 'Свой напиток',
      stores: ['Свой'],
      defaultVol: Number(customVol) || 200,
      volume: Number(customVol) || 200,
      abv: Number(customAbv) || 10,
      sugarPer100: Number(customSugar) || 0,
      carbonated: customCarbonated,
      congeners: 'medium',
      histamine: false,
      additives: ['Пользовательский состав'],
      creamOrFat: false,
      caffeineMg: 0,
      visual: {
        shape: 'vodka_bottle',
        bodyColor: '#036bfc',
        capColor: '#1e3a8a',
        labelBg: '#ffffff',
        labelText: '#036bfc',
        shortTitle: 'CUSTOM',
        subTitle: `${customAbv}%`
      },
      bioSummary: 'Пользовательский напиток с заданными параметрами крепости, сахара и газации.',
      uid: Date.now() + Math.random(),
      offsetMinutes: Number(addOffsetMins) || 0
    };
    setLoggedDrinks((prev) =>
      [...prev, customEntry].sort((a, b) => a.offsetMinutes - b.offsetMinutes)
    );
    setAddOffsetMins((prev) => prev + 30);
    setShowCustomModal(false);
    setCalibrationApplied(false);
  };

  const handleRemoveDrink = (uid) => {
    setLoggedDrinks((prev) => prev.filter((d) => d.uid !== uid));
    setCalibrationApplied(false);
  };

  const toggleSymptom = (id) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  // --- ФАРМАКОКИНЕТИЧЕСКИЙ РАСЧЁТ ---
  const simulation = useMemo(() => {
    const r = bioMetrics.dynamicWidmarkR;
    const betaPerHour = bioMetrics.betaPerHour;
    const meal = MEAL_OPTIONS.find((m) => m.id === mealType) || MEAL_OPTIONS[1];

    const drinksEnriched = loggedDrinks.map((d) => {
      const pureEthanolGrams = d.volume * (d.abv / 100) * 0.789;
      const totalSugarGrams = (d.volume / 100) * (d.sugarPer100 || 0);
      const co2Factor = d.carbonated ? 0.7 : 1.0;
      const tPeak = Math.max(15, meal.absorptionMins * co2Factor);
      return {
        ...d,
        pureEthanolGrams,
        totalSugarGrams,
        tPeak
      };
    });

    const totalEthanolGrams = drinksEnriched.reduce((sum, d) => sum + d.pureEthanolGrams, 0);
    const totalSugarGrams = drinksEnriched.reduce((sum, d) => sum + d.totalSugarGrams, 0);
    const totalCaffeineMg = drinksEnriched.reduce((sum, d) => sum + (d.caffeineMg || 0), 0);

    const congenerWeights = { low: 1, medium: 2.2, high: 3.8, extreme: 5.5 };
    const congenerLoadScore = drinksEnriched.reduce(
      (sum, d) => sum + d.pureEthanolGrams * (congenerWeights[d.congeners] || 1),
      0
    );

    const points = [];
    let peakBac = 0;
    let peakMinute = 0;
    let soberMinute = 0;
    let hasStarted = false;

    // Расчёт на полный 16-часовой горизонт (960 минут) для обзорного графика
    for (let t = 0; t <= 960; t += 10) {
      let absorbedGrams = 0;
      drinksEnriched.forEach((d) => {
        const dt = t - d.offsetMinutes;
        if (dt > 0) {
          const k = 3.0 / d.tPeak;
          const fractionAbsorbed = 1 - Math.exp(-k * dt);
          absorbedGrams += d.pureEthanolGrams * meal.bioavailability * fractionAbsorbed;
        }
      });

      const firstDrinkTime = drinksEnriched.length > 0 ? drinksEnriched[0].offsetMinutes : 0;
      const activeHours = Math.max(0, (t - firstDrinkTime) / 60);
      const rawBac = absorbedGrams / (r * weight);
      const currentBac = Math.max(0, rawBac - betaPerHour * activeHours);

      if (currentBac > 0.01) hasStarted = true;
      if (currentBac > peakBac) {
        peakBac = currentBac;
        peakMinute = t;
      }
      if (hasStarted && currentBac === 0 && soberMinute === 0 && t > peakMinute) {
        soberMinute = t;
      }

      points.push({
        minute: t,
        timeLabel: formatTimeFromOffset(startTime, t),
        bac: Number(currentBac.toFixed(3))
      });
    }

    if (soberMinute === 0 && points.length > 0) {
      soberMinute = points[points.length - 1].minute;
    }

    const recommendedWaterMl = Math.round(350 + totalEthanolGrams * 10 + totalSugarGrams * 2);
    const hydrationDeficitMl = Math.max(0, recommendedWaterMl - waterMl);
    const hydrationPercent = Math.min(
      100,
      Math.round((waterMl / Math.max(1, recommendedWaterMl)) * 100)
    );

    let riskScore = 0;
    if (drinksEnriched.length > 0) {
      const bacContribution = Math.min(48, (peakBac / 1.8) * 48);
      const thresholdContribution = Math.min(22, (totalEthanolGrams / personalThresholdGrams) * 16);
      const congenerContribution = Math.min(14, (congenerLoadScore / 180) * 14);
      const sugarContribution = Math.min(8, (totalSugarGrams / 90) * 8);
      const caffeinePenalty = totalCaffeineMg > 0 ? 10 : 0;
      const emptyStomachPenalty = mealType === 'empty' && totalEthanolGrams > 15 ? 8 : 0;
      const waterPenalty = hydrationDeficitMl > 400 ? Math.min(8, (hydrationDeficitMl / 1000) * 8) : 0;

      riskScore = Math.min(
        100,
        Math.round(
          bacContribution +
            thresholdContribution +
            congenerContribution +
            sugarContribution +
            caffeinePenalty +
            emptyStomachPenalty +
            waterPenalty
        )
      );
    }

    let tierIndex = 0;
    if (riskScore >= 80 || peakBac >= 1.75) {
      tierIndex = 4;
    } else if (riskScore >= 60 || peakBac >= 1.25) {
      tierIndex = 3;
    } else if (riskScore >= 40 || peakBac >= 0.8) {
      tierIndex = 2;
    } else if (riskScore >= 20 || peakBac >= 0.35) {
      tierIndex = 1;
    } else {
      tierIndex = 0;
    }

    const severityForecast = SEVERITY_TIERS[tierIndex];

    return {
      drinksEnriched,
      totalEthanolGrams,
      totalSugarGrams,
      totalCaffeineMg,
      congenerLoadScore,
      peakBac,
      peakMinute,
      soberMinute,
      points,
      recommendedWaterMl,
      hydrationDeficitMl,
      hydrationPercent,
      meal,
      riskScore,
      severityForecast
    };
  }, [bioMetrics, weight, startTime, mealType, waterMl, loggedDrinks, personalThresholdGrams]);

  // --- АНАЛИЗАТОР КОНФЛИКТОВ СМЕШИВАНИЯ ---
  const mixingWarnings = useMemo(() => {
    const warnings = [];
    const drinks = simulation.drinksEnriched;
    if (drinks.length === 0) return warnings;

    const hasCarbonated = drinks.some((d) => d.carbonated);
    const hasSpirits = drinks.some((d) => d.abv >= 25);
    const hasCaffeine = drinks.some((d) => (d.caffeineMg || 0) > 0);
    const hasCream = drinks.some((d) => d.creamOrFat);
    const hasAcidOrBeer = drinks.some((d) => d.category === 'beer' || d.category === 'wine');
    const highCongenerDrinks = drinks.filter(
      (d) => d.congeners === 'high' || d.congeners === 'extreme'
    );
    const distinctIds = new Set(drinks.map((d) => d.id));

    if (hasCaffeine && drinks.length > 1) {
      warnings.push({
        level: 'danger',
        title: 'Опасный микс: Кофеин / Таурин + Алкоголь',
        text: 'Стимуляторы маскируют чувство опьянения («эффект бодрого пьяного»). Вы не ощущаете реальную интоксикацию, продолжаете пить и перегружаете сердце.'
      });
    }

    if (hasCream && hasAcidOrBeer) {
      warnings.push({
        level: 'danger',
        title: 'Конфликт состава: Сливки (Baileys) + Кислота / CO₂',
        text: 'Молочный белок казеин при контакте с кислотой вина или углекислотой пива сворачивается прямо в желудке, провоцируя спазм и тошноту.'
      });
    }

    if (hasCarbonated && hasSpirits) {
      warnings.push({
        level: 'danger',
        title: 'Эффект ускорителя CO₂ (Газация + Крепкое)',
        text: 'Углекислый газ ускоряет эвакуацию этанола из желудка в тонкий кишечник на 30–40%. Крепкий алкоголь всасывается лавинообразно.'
      });
    }

    if (highCongenerDrinks.length > 0 && distinctIds.size > 1) {
      warnings.push({
        level: 'warning',
        title: 'Конгенеровый шторм (Сивушные масла + Смешивание)',
        text: `В сессии есть напитки с высокой долей сивушных масел (${highCongenerDrinks
          .map((d) => d.name)
          .join(', ')}). Смешивание перегружает фермент ALDH и усиливает головную боль.`
      });
    }

    if (simulation.totalSugarGrams > 65) {
      warnings.push({
        level: 'warning',
        title: `Сахарная перегрузка (${Math.round(simulation.totalSugarGrams)} г сахара)`,
        text: 'Избыток сахара из сладких напитков усиливает осмотическое обезвоживание и провоцирует утреннее падение глюкозы.'
      });
    }

    return warnings;
  }, [simulation]);

  // --- УТРЕННЯЯ ДИАГНОСТИКА ---
  const morningDiagnosis = useMemo(() => {
    const causes = [];
    const recommendations = [];

    const highCongenersList = loggedDrinks.filter(
      (d) => d.congeners === 'high' || d.congeners === 'extreme'
    );
    const histamineDrinks = loggedDrinks.filter((d) => d.histamine);
    const hasCaffeine = loggedDrinks.some((d) => (d.caffeineMg || 0) > 0);
    const exceededThreshold = simulation.totalEthanolGrams > personalThresholdGrams;

    if (selectedSymptoms.includes('headache')) {
      if (highCongenersList.length > 0 || histamineDrinks.length > 0) {
        const culprits = [...new Set([...highCongenersList, ...histamineDrinks].map((d) => d.name))];
        causes.push({
          title: 'Конгенеровый и гистаминовый вазоспазм',
          detail: `Конкретные виновники в вашем логе: ${culprits.join(
            ', '
          )}. Они содержат сивушные масла или гистамины/танины, вызывающие расширение сосудов оболочек мозга.`
        });
      } else {
        causes.push({
          title: 'Токсическое действие ацетальдегида',
          detail: `Печень окислила ${Math.round(
            simulation.totalEthanolGrams
          )} г этанола до ацетальдегида, что вызвало нейрогенное воспаление.`
        });
      }
    }

    if (selectedSymptoms.includes('thirst') || simulation.hydrationDeficitMl > 300) {
      causes.push({
        title: 'Блокада вазопрессина (АДГ) и осмотический сдвиг',
        detail: `Дефицит чистой воды составил ~${simulation.hydrationDeficitMl} мл. Почки вывели воду вместе с натрием и калием.`
      });
      recommendations.push(
        `Восполнить электролиты: выпить ${Math.min(
          800,
          Math.max(400, simulation.hydrationDeficitMl)
        )} мл минеральной гидрокарбонатной воды без газа.`
      );
    }

    if (selectedSymptoms.includes('nausea') || selectedSymptoms.includes('weakness')) {
      causes.push({
        title:
          mealType === 'empty'
            ? 'Гастритный спазм натощак и гипогликемия'
            : 'Блокада глюконеогенеза в печени',
        detail:
          'Пока ферменты печени расщепляют этанол, синтез глюкозы заблокирован. Мозг испытывает дефицит энергии, а слизистая желудка раздражена.'
      });
      recommendations.push(
        'Съесть лёгкие сложные углеводы и тёплый бульон (овсянка на воде, банан, куриный бульон) для мягкого подъёма глюкозы.'
      );
    }

    if (selectedSymptoms.includes('heart') || hasCaffeine) {
      causes.push({
        title: hasCaffeine
          ? 'Пост-стимуляторный сбой (Кофеин/Таурин + Глутаматный отскок)'
          : 'Глутаматный отскок (ГАМК / Глутамат дисбаланс)',
        detail:
          'Мозг компенсирует вечернюю стимуляцию тормозных рецепторов ГАМК резким выбросом возбуждающего глутамата и кортизола.'
      });
      recommendations.push(
        'Исключить кофе и энергетики в первые 4 часа после пробуждения — они усилят тахикардию и тревожность.'
      );
    }

    if (exceededThreshold) {
      causes.push({
        title: `Превышен ваш персональный порог (${personalThresholdGrams} г спирта)`,
        detail: `Вы употребили ${Math.round(
          simulation.totalEthanolGrams
        )} г чистого этанола — это на ${Math.round(
          simulation.totalEthanolGrams - personalThresholdGrams
        )} г выше вашей биометрической нормы.`
      });
    }

    if (recommendations.length === 0) {
      recommendations.push(
        'Выпить 300–400 мл чистой воды и обеспечить спокойный отдых для завершения утилизации метаболитов.'
      );
    }

    return { causes, recommendations };
  }, [loggedDrinks, selectedSymptoms, simulation, mealType, personalThresholdGrams]);

  const handleCalibrateProfile = () => {
    if (simulation.totalEthanolGrams <= 0) return;

    if (morningScore <= 5 && simulation.totalEthanolGrams < personalThresholdGrams + 15) {
      const adjusted = Math.max(
        25,
        Math.round(personalThresholdGrams * 0.7 + simulation.totalEthanolGrams * 0.25)
      );
      setPersonalThresholdGrams(adjusted);
    } else if (morningScore >= 8 && simulation.totalEthanolGrams > personalThresholdGrams) {
      const adjusted = Math.round(
        personalThresholdGrams * 0.6 + simulation.totalEthanolGrams * 0.4
      );
      setPersonalThresholdGrams(adjusted);
    }

    setDrinkRatings((prev) => {
      const updated = [...prev];
      loggedDrinks.forEach((ld) => {
        const idx = updated.findIndex((r) => r.id === ld.id);
        if (idx !== -1) {
          const item = updated[idx];
          const newScore = Number(
            ((item.score * item.sessions + morningScore) / (item.sessions + 1)).toFixed(1)
          );
          updated[idx] = {
            ...item,
            score: newScore,
            sessions: item.sessions + 1
          };
        } else if (ld.category !== 'custom') {
          updated.push({
            id: ld.id,
            name: ld.name,
            score: morningScore,
            sessions: 1,
            note: ld.bioSummary.slice(0, 72) + '...'
          });
        }
      });
      return updated.sort((a, b) => b.score - a.score);
    });

    setCalibrationApplied(true);
  };

  // --- ОТДАЛЁННЫЙ (ОТЗУМЛЕННЫЙ) SVG ГРАФИК КРИВОЙ BAC НА 16 ЧАСОВ ---
  const renderBacChart = () => {
    const pts = simulation.points;
    if (!pts || pts.length < 2) return null;

    const width = 820;
    const height = 280;
    const padLeft = 52;
    const padRight = 28;
    const padTop = 32;
    const padBottom = 40;

    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    // Отзумленная шкала: всегда показываем минимум 16 часов (960 мин) и минимум 2.8‰ по вертикали
    const maxBac = Math.max(2.8, simulation.peakBac * 1.45);
    const maxMinute = 960;

    const getX = (m) => padLeft + (m / maxMinute) * plotW;
    const getY = (bac) => padTop + plotH - (bac / maxBac) * plotH;

    const pathData = pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${getX(p.minute).toFixed(1)} ${getY(p.bac).toFixed(1)}`
      )
      .join(' ');

    const areaData = `${pathData} L ${getX(pts[pts.length - 1].minute).toFixed(1)} ${(
      padTop + plotH
    ).toFixed(1)} L ${getX(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

    const yTicks = [0, 0.5, 1.0, 1.5, 2.0, 2.5].filter((v) => v <= maxBac);
    // Крупный обзорный шаг каждые 2 часа (120 мин)
    const xTicks = [0, 120, 240, 360, 480, 600, 720, 840, 960];

    const peakX = getX(simulation.peakMinute);
    const peakY = getY(simulation.peakBac);

    return (
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[560px] select-none">
          <defs>
            <linearGradient id="gradusRoyalBlueArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#036bfc" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#1e80ff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#05132e" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="gradusRoyalBlueLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#338bff" />
              <stop offset="50%" stopColor="#036bfc" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Горизонтальная сетка */}
          {yTicks.map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#173873"
                  strokeOpacity="0.55"
                  strokeDasharray={val === 0 ? '0' : '4 5'}
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-blue-200/70 text-[11px] font-mono"
                >
                  {val.toFixed(1)}‰
                </text>
              </g>
            );
          })}

          {/* Вертикальная сетка (шаг 2 часа) */}
          {xTicks.map((m) => {
            const x = getX(m);
            return (
              <g key={m}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={padTop + plotH}
                  stroke="#102956"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-blue-200/75 text-[11px] font-mono"
                >
                  {formatTimeFromOffset(startTime, m)}
                </text>
              </g>
            );
          })}

          {/* Заливка и линия графика */}
          <path d={areaData} fill="url(#gradusRoyalBlueArea)" />
          <path
            d={pathData}
            fill="none"
            stroke="url(#gradusRoyalBlueLine)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Отметки времени приёма напитков */}
          {simulation.drinksEnriched.map((d) => {
            const dx = getX(Math.min(maxMinute, d.offsetMinutes));
            return (
              <g key={d.uid}>
                <line
                  x1={dx}
                  y1={padTop + plotH}
                  x2={dx}
                  y2={padTop + plotH - 12}
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <circle cx={dx} cy={padTop + plotH} r="3.5" fill="#38bdf8" />
              </g>
            );
          })}

          {/* Точка пика */}
          {simulation.peakBac > 0 && (
            <g>
              <circle
                cx={peakX}
                cy={peakY}
                r="5.5"
                fill="#05132e"
                stroke="#338bff"
                strokeWidth="2.5"
              />
              <rect
                x={Math.min(width - 132, Math.max(padLeft, peakX - 56))}
                y={Math.max(4, peakY - 28)}
                width="112"
                height="21"
                rx="6"
                fill="#09214d"
                stroke="#036bfc"
                strokeWidth="1.2"
              />
              <text
                x={Math.min(width - 76, Math.max(padLeft + 56, peakX))}
                y={Math.max(18, peakY - 14)}
                textAnchor="middle"
                className="fill-white text-[11px] font-mono font-bold"
              >
                Пик {simulation.peakBac.toFixed(2)}‰
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  };

  // ============================================================================
  // ЭКРАН 1: ОНБОРДИНГ НА ЧИСТОМ БЕЛОМ ФОНЕ (#FFFFFF)
  // ============================================================================
  if (appPhase === 'onboarding') {
    return (
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        className="min-h-screen bg-white text-slate-900 flex flex-col justify-between px-5 py-7 sm:px-8 sm:py-10 select-none overflow-hidden"
      >
        <style>{`
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(36px) scale(0.985); }
            to { opacity: 1; transform: translateX(0) scale(1); }
          }
          @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-36px) scale(0.985); }
            to { opacity: 1; transform: translateX(0) scale(1); }
          }
          .anim-slide-next {
            animation: slideInRight 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          .anim-slide-prev {
            animation: slideInLeft 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
        `}</style>

        <div className="max-w-md w-full mx-auto flex items-center justify-between">
          <GradusLogo darkText />
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4].map((dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => goToStep(dotIdx)}
                aria-label={`Шаг ${dotIdx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  onboardingStep === dotIdx
                    ? 'w-7 bg-[#036bfc]'
                    : onboardingStep > dotIdx
                    ? 'w-2 bg-[#036bfc]/45'
                    : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div
          onClick={(e) => {
            if (
              e.target.tagName === 'INPUT' ||
              e.target.closest('button') ||
              e.target.closest('[data-interactive="true"]')
            ) {
              return;
            }
            goToStep(onboardingStep + 1);
          }}
          className="flex-1 max-w-md w-full mx-auto flex flex-col justify-center py-6 cursor-pointer"
        >
          <div
            key={onboardingStep}
            className={slideDirection === 'next' ? 'anim-slide-next' : 'anim-slide-prev'}
          >
            {onboardingStep === 0 && (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#036bfc]/10 text-[#036bfc] text-xs font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-[#036bfc] animate-pulse" />
                  Научный контроль пьянки
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-[1.15]">
                  Твой умный гид по культуре пития
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                  Привет! <span className="font-semibold text-slate-900">Градус</span> — твой
                  помощник, созданный для того, чтобы помочь тебе насладиться алкогольными напитками
                  на вечеринке без риска потери контроля и неопределённости насчёт твоего состояния
                  на утро, ведь похмелье — далеко не лучшая часть дня, верно?
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                  <span>Свайпни влево или нажми на экран, чтобы продолжить</span>
                </div>
              </div>
            )}

            {onboardingStep === 1 && (
              <div className="space-y-6" data-interactive="true">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#036bfc]">
                    Шаг 1 из 4 • Биометрия
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    Укажи свой пол
                  </h2>
                  <p className="text-sm text-slate-500">
                    Влияет на коэффициент распределения воды и скорость работы алкогольдегидрогеназы.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setGender('male');
                      setTimeout(() => goToStep(2), 260);
                    }}
                    className={`p-6 rounded-3xl border-2 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between h-44 ${
                      gender === 'male'
                        ? 'border-[#036bfc] bg-gradient-to-br from-[#036bfc] to-[#0248b3] text-white shadow-xl shadow-[#036bfc]/25 scale-[1.02]'
                        : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#036bfc]/50'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${
                        gender === 'male' ? 'bg-white/20' : 'bg-white border border-slate-200'
                      }`}
                    >
                      ♂
                    </div>
                    <div>
                      <div className="text-lg font-bold">Мужской</div>
                      <div
                        className={`text-xs font-mono mt-0.5 ${
                          gender === 'male' ? 'text-blue-100' : 'text-slate-400'
                        }`}
                      >
                        Фактор r ≈ 0.68
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setGender('female');
                      setTimeout(() => goToStep(2), 260);
                    }}
                    className={`p-6 rounded-3xl border-2 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between h-44 ${
                      gender === 'female'
                        ? 'border-[#036bfc] bg-gradient-to-br from-[#036bfc] to-[#0248b3] text-white shadow-xl shadow-[#036bfc]/25 scale-[1.02]'
                        : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#036bfc]/50'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${
                        gender === 'female' ? 'bg-white/20' : 'bg-white border border-slate-200'
                      }`}
                    >
                      ♀
                    </div>
                    <div>
                      <div className="text-lg font-bold">Женский</div>
                      <div
                        className={`text-xs font-mono mt-0.5 ${
                          gender === 'female' ? 'text-blue-100' : 'text-slate-400'
                        }`}
                      >
                        Фактор r ≈ 0.55
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {onboardingStep === 2 && (
              <div className="space-y-6" data-interactive="true">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#036bfc]">
                    Шаг 2 из 4 • Метаболизм
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    Сколько тебе лет?
                  </h2>
                  <p className="text-sm text-slate-500">
                    Возраст учитывается в формуле Ватсона при расчёте объёма жидкости и активности ферментов печени.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-7 text-center space-y-6">
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => setAge((a) => Math.max(18, a - 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      −
                    </button>
                    <div>
                      <span className="text-6xl font-black font-mono text-[#036bfc] tracking-tight">
                        {age}
                      </span>
                      <span className="text-lg font-semibold text-slate-400 ml-2">лет</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAge((a) => Math.min(80, a + 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <input
                    type="range"
                    min="18"
                    max="80"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full accent-[#036bfc] cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />
                </div>
              </div>
            )}

            {onboardingStep === 3 && (
              <div className="space-y-6" data-interactive="true">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#036bfc]">
                    Шаг 3 из 4 • Объём распределения
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    Твой рост
                  </h2>
                  <p className="text-sm text-slate-500">
                    Рост позволяет точнее определить водный баланс тканей по клинической формуле Ватсона.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-7 text-center space-y-6">
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => setHeight((h) => Math.max(140, h - 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      −
                    </button>
                    <div>
                      <span className="text-6xl font-black font-mono text-[#036bfc] tracking-tight">
                        {height}
                      </span>
                      <span className="text-lg font-semibold text-slate-400 ml-2">см</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeight((h) => Math.min(220, h + 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <input
                    type="range"
                    min="140"
                    max="220"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full accent-[#036bfc] cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />
                </div>
              </div>
            )}

            {onboardingStep === 4 && (
              <div className="space-y-6" data-interactive="true">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#036bfc]">
                    Шаг 4 из 4 • Финальный параметр
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    Твой вес
                  </h2>
                  <p className="text-sm text-slate-500">
                    Ключевой параметр для расчёта концентрации алкоголя в промилле (‰) и безопасной нормы.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-7 text-center space-y-6">
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => setWeight((w) => Math.max(40, w - 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      −
                    </button>
                    <div>
                      <span className="text-6xl font-black font-mono text-[#036bfc] tracking-tight">
                        {weight}
                      </span>
                      <span className="text-lg font-semibold text-slate-400 ml-2">кг</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWeight((w) => Math.min(160, w + 1))}
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-800 text-2xl font-bold hover:border-[#036bfc] transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <input
                    type="range"
                    min="40"
                    max="160"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full accent-[#036bfc] cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-md w-full mx-auto flex items-center justify-between gap-3 pt-4">
          {onboardingStep > 0 ? (
            <button
              type="button"
              onClick={() => goToStep(onboardingStep - 1)}
              className="px-5 py-3.5 rounded-2xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
            >
              Назад
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={() => goToStep(onboardingStep + 1)}
            className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#036bfc] to-[#0250c4] hover:from-[#1a7aff] hover:to-[#036bfc] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#036bfc]/25 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <span>
              {onboardingStep === 0
                ? 'Начать настройку'
                : onboardingStep === 4
                ? 'Создать мой био-профиль'
                : 'Далее'}
            </span>
            <span className="text-lg leading-none">→</span>
          </button>
        </div>
      </div>
    );
  }

  // ============================================================================
  // ЭКРАН 2: АНИМАЦИЯ ГЕНЕРАЦИИ ПРОФИЛЯ
  // ============================================================================
  if (appPhase === 'generating') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-[#d6e6ff] to-[#05132e] flex flex-col items-center justify-center px-6 text-center transition-all duration-700">
        <div className="max-w-md w-full bg-white/95 backdrop-blur-xl border border-blue-100 rounded-3xl p-8 shadow-2xl shadow-[#036bfc]/20 space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div
              className="absolute inset-0 rounded-full border-4 border-[#036bfc] border-t-transparent animate-spin"
              style={{ animationDuration: '1.1s' }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-mono font-extrabold text-[#036bfc] text-base">
              {genProgress}%
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              Генерируем профиль с учётом твоих физических составляющих...
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Калибруем формулу Ватсона и скорость ферментативной утилизации этанола
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-left pt-1">
            <div
              className={`p-3 rounded-2xl border transition-all duration-300 ${
                genProgress >= 25
                  ? 'bg-[#036bfc]/10 border-[#036bfc]/30 opacity-100'
                  : 'bg-slate-50 border-slate-100 opacity-40'
              }`}
            >
              <div className="text-[11px] text-slate-500">Вода в теле (TBW)</div>
              <div className="text-sm font-mono font-bold text-[#036bfc] mt-0.5">
                {bioMetrics.tbwLiters} л
              </div>
            </div>

            <div
              className={`p-3 rounded-2xl border transition-all duration-300 ${
                genProgress >= 50
                  ? 'bg-[#036bfc]/10 border-[#036bfc]/30 opacity-100'
                  : 'bg-slate-50 border-slate-100 opacity-40'
              }`}
            >
              <div className="text-[11px] text-slate-500">Фактор Видмарка</div>
              <div className="text-sm font-mono font-bold text-[#036bfc] mt-0.5">
                r = {bioMetrics.dynamicWidmarkR}
              </div>
            </div>

            <div
              className={`p-3 rounded-2xl border transition-all duration-300 ${
                genProgress >= 75
                  ? 'bg-[#036bfc]/10 border-[#036bfc]/30 opacity-100'
                  : 'bg-slate-50 border-slate-100 opacity-40'
              }`}
            >
              <div className="text-[11px] text-slate-500">Скорость печени</div>
              <div className="text-sm font-mono font-bold text-[#036bfc] mt-0.5">
                ~{bioMetrics.liverGramsPerHour} г/час
              </div>
            </div>

            <div
              className={`p-3 rounded-2xl border transition-all duration-300 ${
                genProgress >= 95
                  ? 'bg-[#036bfc]/10 border-[#036bfc]/30 opacity-100'
                  : 'bg-slate-50 border-slate-100 opacity-40'
              }`}
            >
              <div className="text-[11px] text-slate-500">Безопасный порог</div>
              <div className="text-sm font-mono font-bold text-[#036bfc] mt-0.5">
                {bioMetrics.autoSafeThreshold} г спирта
              </div>
            </div>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#036bfc] to-[#38bdf8] transition-all duration-150"
              style={{ width: `${genProgress}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // ЭКРАН 3: ОСНОВНОЕ ПРИЛОЖЕНИЕ «ГРАДУС» В ПАЛИТРЕ ВОКРУГ #036BFC
  // ============================================================================
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#06183a] via-[#05122b] to-[#030b1c] text-slate-100 flex flex-col font-sans selection:bg-[#036bfc]/40 pb-20">
      {/* ВЕРХНЯЯ ПАНЕЛЬ НАВИГАЦИИ */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#061a42]/95 via-[#082256]/95 to-[#061a42]/95 backdrop-blur-xl border-b border-[#036bfc]/35 shadow-lg shadow-[#020b1f]/50">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GradusLogo />
              <span className="hidden md:inline-block text-xs font-mono text-blue-200/80 bg-[#041029]/70 px-3 py-1 rounded-xl border border-[#036bfc]/30">
                {gender === 'male' ? 'М' : 'Ж'} • {age} лет • {height} см • {weight} кг
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setOnboardingStep(0);
                setAppPhase('onboarding');
              }}
              className="sm:hidden px-3 py-1.5 rounded-xl bg-[#041029] border border-[#036bfc]/40 text-xs text-blue-100"
            >
              Профиль
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex bg-[#041029]/80 p-1 rounded-xl border border-[#036bfc]/35 text-xs">
              <button
                type="button"
                onClick={() => setSessionMode('plan')}
                className={`px-3.5 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                  sessionMode === 'plan'
                    ? 'bg-gradient-to-r from-[#036bfc] to-[#1e80ff] text-white shadow-md shadow-[#036bfc]/30'
                    : 'text-blue-200/70 hover:text-white'
                }`}
              >
                Планирую выпить
              </button>
              <button
                type="button"
                onClick={() => setSessionMode('live')}
                className={`px-3.5 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                  sessionMode === 'live'
                    ? 'bg-gradient-to-r from-[#036bfc] to-[#1e80ff] text-white shadow-md shadow-[#036bfc]/30'
                    : 'text-blue-200/70 hover:text-white'
                }`}
              >
                Уже пью
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOnboardingStep(0);
                setAppPhase('onboarding');
              }}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-[#041029]/80 hover:bg-[#036bfc]/20 border border-[#036bfc]/40 text-xs font-medium text-blue-100 transition cursor-pointer"
            >
              Изменить параметры
            </button>
          </div>
        </div>

        {/* ЧИСТЫЕ КРУПНЫЕ ТАБЫ ЭТАПОВ */}
        <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('prep')}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'prep'
                ? 'border-[#338bff] text-white bg-gradient-to-t from-[#036bfc]/25 to-transparent'
                : 'border-transparent text-blue-200/65 hover:text-white'
            }`}
          >
            1. Подготовка и Выбор напитков
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('curve')}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              activeTab === 'curve'
                ? 'border-[#338bff] text-white bg-gradient-to-t from-[#036bfc]/25 to-transparent'
                : 'border-transparent text-blue-200/65 hover:text-white'
            }`}
          >
            <span>2. График и Совместимость</span>
            {mixingWarnings.length > 0 && (
              <span className="px-2 py-0.5 text-[11px] rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">
                {mixingWarnings.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('morning')}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'morning'
                ? 'border-[#338bff] text-white bg-gradient-to-t from-[#036bfc]/25 to-transparent'
                : 'border-transparent text-blue-200/65 hover:text-white'
            }`}
          >
            3. Разбор утра и Рейтинг
          </button>
        </div>
      </header>

      {/* ЛАКОНИЧНЫЙ ВИДЖЕТ 5-УРОВНЕВОЙ ШКАЛЫ ПРОГНОЗА */}
      <div className="max-w-7xl w-full mx-auto px-4 pt-6">
        <div
          className={`rounded-3xl border p-5 sm:p-6 backdrop-blur-md transition-all shadow-xl shadow-[#020a1c]/50 ${simulation.severityForecast.bg} ${simulation.severityForecast.border}`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#041029]/80 text-blue-200 border border-[#036bfc]/35">
                  {sessionMode === 'plan' ? 'Прогноз пьянки' : 'Текущее состояние'}
                </span>
                <span
                  className={`text-xl sm:text-2xl font-extrabold tracking-tight ${simulation.severityForecast.color}`}
                >
                  {simulation.severityForecast.name}
                </span>
                <span className="text-xs font-mono text-blue-100 bg-[#041029]/70 px-3 py-1 rounded-lg border border-[#036bfc]/30">
                  Пик: {simulation.peakBac.toFixed(2)}‰ • Риск: {simulation.riskScore}/100
                </span>
              </div>
              <p className="text-sm text-white/95 font-medium">
                {simulation.severityForecast.shortDesc}
              </p>
            </div>

            {/* 5-уровневый индикатор */}
            <div className="w-full lg:w-80 shrink-0 space-y-2">
              <div className="grid grid-cols-5 gap-2">
                {SEVERITY_TIERS.map((t) => {
                  const isCurrent = t.tier === simulation.severityForecast.tier;
                  const isPassed = t.tier <= simulation.severityForecast.tier;
                  return (
                    <div key={t.tier} className="space-y-1">
                      <div
                        className={`h-2.5 rounded-full transition-all ${
                          isPassed ? t.barColor : 'bg-[#041029]'
                        } ${isCurrent ? 'ring-2 ring-white scale-y-110' : 'opacity-65'}`}
                      />
                      <div
                        className={`text-[11px] text-center font-mono ${
                          isCurrent ? 'text-white font-bold' : 'text-blue-200/50'
                        }`}
                      >
                        {t.tier}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[11px] text-blue-200/70">
                <span>1. Норм</span>
                <span>3. Сомнительно</span>
                <span>5. Разъебало</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* ================= ВКЛАДКА 1: ПОДГОТОВКА И ВИЗУАЛЬНАЯ ВИТРИНА НАПИТКОВ ================= */}
        {activeTab === 'prep' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* ЛЕВАЯ КОЛОНКА (4 cols): Чистая панель настроек */}
            <div className="lg:col-span-4 space-y-5">
              {/* Время начала пьянки и био-норма */}
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-4 shadow-xl shadow-[#020a1c]/40">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">Время начала пьянки</h2>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="bg-[#041029] border border-[#036bfc]/50 rounded-xl px-3.5 py-2 text-base font-mono font-bold text-white focus:outline-none focus:border-[#338bff]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-2xl bg-[#041029]/75 border border-[#036bfc]/25">
                    <div className="text-xs text-blue-200/70">Твоя норма спирта</div>
                    <div className="text-lg font-mono font-extrabold text-white mt-0.5">
                      {personalThresholdGrams} г
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#041029]/75 border border-[#036bfc]/25">
                    <div className="text-xs text-blue-200/70">Скорость печени</div>
                    <div className="text-lg font-mono font-extrabold text-sky-300 mt-0.5">
                      ~{bioMetrics.liverGramsPerHour} г/ч
                    </div>
                  </div>
                </div>
              </section>

              {/* Еда до начала */}
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-3 shadow-xl shadow-[#020a1c]/40">
                <h2 className="text-base font-bold text-white">Что ты ел перед пьянкой</h2>
                <div className="space-y-2">
                  {MEAL_OPTIONS.map((m) => {
                    const active = mealType === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMealType(m.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#036bfc]/35 to-[#1e80ff]/20 border-[#338bff] shadow-md'
                            : 'bg-[#041029]/65 border-[#036bfc]/20 hover:border-[#036bfc]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">{m.label}</span>
                          <span
                            className={`text-[11px] font-mono px-2 py-0.5 rounded-lg border shrink-0 ${m.badgeColor}`}
                          >
                            Пик ~{m.absorptionMins}м
                          </span>
                        </div>
                        <p className="text-xs text-blue-200/70 mt-1">{m.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Трекер воды */}
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-3.5 shadow-xl shadow-[#020a1c]/40">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">Выпитая вода</h2>
                  <span className="text-sm font-mono font-bold text-sky-300">
                    {waterMl} / {simulation.recommendedWaterMl} мл
                  </span>
                </div>

                <div className="w-full h-3 bg-[#041029] rounded-full overflow-hidden border border-[#036bfc]/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#036bfc] to-[#38bdf8] transition-all duration-300"
                    style={{ width: `${simulation.hydrationPercent}%` }}
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setWaterMl((w) => w + 250)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#036bfc]/25 hover:bg-[#036bfc]/40 text-white border border-[#338bff]/40 text-xs font-bold transition cursor-pointer"
                  >
                    + 250 мл
                  </button>
                  <button
                    type="button"
                    onClick={() => setWaterMl((w) => w + 500)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#036bfc]/25 hover:bg-[#036bfc]/40 text-white border border-[#338bff]/40 text-xs font-bold transition cursor-pointer"
                  >
                    + 500 мл
                  </button>
                  {waterMl > 0 && (
                    <button
                      type="button"
                      onClick={() => setWaterMl(0)}
                      className="px-3 py-2 rounded-xl bg-[#041029] text-blue-200/60 hover:text-white text-xs transition cursor-pointer"
                    >
                      Сброс
                    </button>
                  )}
                </div>
              </section>

              {/* Выбранный список напитков */}
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-3 shadow-xl shadow-[#020a1c]/40">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">
                    Мой сет ({loggedDrinks.length})
                  </h3>
                  <span className="text-xs font-mono font-bold text-sky-300">
                    {simulation.totalEthanolGrams.toFixed(1)} г спирта
                  </span>
                </div>

                {loggedDrinks.length === 0 ? (
                  <div className="text-center py-6 border border-dashed border-[#036bfc]/35 rounded-2xl text-blue-200/60 text-xs">
                    Нажми на любую картинку напитка на витрине справа
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {simulation.drinksEnriched.map((drink) => (
                      <div
                        key={drink.uid}
                        className="flex items-center justify-between p-2.5 rounded-2xl bg-[#041029]/85 border border-[#036bfc]/25"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <DrinkProductGraphic visual={drink.visual} size="md" />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">
                              {drink.name}
                            </div>
                            <div className="text-[11px] text-sky-300 font-mono mt-0.5">
                              {formatTimeFromOffset(startTime, drink.offsetMinutes)} •{' '}
                              {drink.volume} мл ({drink.abv}%)
                            </div>
                            <div className="text-[11px] text-blue-200/65 font-mono">
                              Чистый спирт: {drink.pureEthanolGrams.toFixed(1)} г
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveDrink(drink.uid)}
                          className="p-2 rounded-xl text-blue-200/50 hover:text-rose-300 hover:bg-rose-500/15 transition shrink-0 cursor-pointer"
                          title="Убрать"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* ПРАВАЯ КОЛОНКА (8 cols): ВИЗУАЛЬНАЯ ВИТРИНА НАПИТКОВ ИЗ СУПЕРМАРКЕТОВ УКРАИНЫ */}
            <div className="lg:col-span-8 space-y-5">
              {/* Карточка выбранного напитка с его биохимией */}
              {inspectedDrink && (
                <section className="bg-gradient-to-r from-[#0b275c] via-[#09204d] to-[#081c45] border border-[#338bff]/50 rounded-3xl p-5 shadow-xl shadow-[#036bfc]/15">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 rounded-2xl bg-[#041029]/80 border border-[#036bfc]/40">
                        <DrinkProductGraphic visual={inspectedDrink.visual} size="lg" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-extrabold text-white">
                            {inspectedDrink.name}
                          </h3>
                          <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-[#036bfc] text-white">
                            {inspectedDrink.abv}%
                          </span>
                        </div>
                        <p className="text-xs text-blue-100/85 max-w-xl leading-relaxed">
                          {inspectedDrink.bioSummary}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                          <span className="px-2 py-0.5 rounded-md bg-[#041029] text-blue-200 border border-[#036bfc]/30">
                            Сахар: {inspectedDrink.sugarPer100} г/100мл
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md border ${
                              CONGENER_LABELS[inspectedDrink.congeners]?.color
                            }`}
                          >
                            Сивуха: {CONGENER_LABELS[inspectedDrink.congeners]?.text}
                          </span>
                          {inspectedDrink.carbonated && (
                            <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-200 border border-sky-400/35">
                              Газация CO₂
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Контролы добавления порции */}
                    <div className="flex flex-wrap sm:flex-col items-stretch gap-2 w-full sm:w-auto shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-[#041029] border border-[#036bfc]/45 rounded-xl px-2.5 py-1.5">
                          <input
                            type="number"
                            min="15"
                            max="2000"
                            step="10"
                            value={addVolume}
                            onChange={(e) => setAddVolume(Number(e.target.value))}
                            className="w-14 bg-transparent text-xs font-mono font-bold text-white text-right focus:outline-none"
                          />
                          <span className="text-xs text-blue-200/70 ml-1">мл</span>
                        </div>

                        <select
                          value={addOffsetMins}
                          onChange={(e) => setAddOffsetMins(Number(e.target.value))}
                          className="bg-[#041029] border border-[#036bfc]/45 rounded-xl px-2.5 py-1.5 text-xs font-mono text-sky-300 focus:outline-none"
                        >
                          {[0, 15, 30, 45, 60, 90, 120, 150, 180, 240, 300].map((m) => (
                            <option key={m} value={m}>
                              +{m}м ({formatTimeFromOffset(startTime, m)})
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddCatalogDrink(inspectedDrink)}
                        className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#036bfc] to-[#1e80ff] hover:from-[#1a7aff] hover:to-[#338bff] text-white font-bold text-xs shadow-lg shadow-[#036bfc]/30 transition cursor-pointer"
                      >
                        + Добавить в пьянку
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* Витрина супермаркетов Украины с картинками */}
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-4 shadow-xl shadow-[#020a1c]/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-white">
                      Витрина напитков (Сільпо, АТБ, Novus, Rozetka)
                    </h2>
                    <p className="text-xs text-blue-200/75">
                      Выбери напиток по картинке, чтобы посмотреть состав или сразу добавить в сет
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCustomModal((v) => !v)}
                    className="px-3.5 py-2 rounded-xl bg-[#041029] hover:bg-[#036bfc]/25 text-sky-300 border border-[#036bfc]/45 text-xs font-bold transition self-start cursor-pointer"
                  >
                    + Свой напиток
                  </button>
                </div>

                {showCustomModal && (
                  <div className="p-4 rounded-2xl bg-[#041029] border border-[#338bff]/50 space-y-3">
                    <div className="text-xs font-bold text-sky-300">Свой напиток / коктейль</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="col-span-2">
                        <label className="block text-[11px] text-blue-200/70 mb-1">Название</label>
                        <input
                          type="text"
                          value={customName}
                          onChange={(e) => setCustomName(e.target.value)}
                          className="w-full bg-[#0a2352] border border-[#036bfc]/45 rounded-xl px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-blue-200/70 mb-1">Объём (мл)</label>
                        <input
                          type="number"
                          value={customVol}
                          onChange={(e) => setCustomVol(Number(e.target.value))}
                          className="w-full bg-[#0a2352] border border-[#036bfc]/45 rounded-xl px-3 py-1.5 text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-blue-200/70 mb-1">Градус (%)</label>
                        <input
                          type="number"
                          step="0.5"
                          value={customAbv}
                          onChange={(e) => setCustomAbv(Number(e.target.value))}
                          className="w-full bg-[#0a2352] border border-[#036bfc]/45 rounded-xl px-3 py-1.5 text-xs font-mono text-white"
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4 text-xs text-blue-100">
                        <label className="flex items-center gap-1.5">
                          <span>Сахар г/100мл:</span>
                          <input
                            type="number"
                            value={customSugar}
                            onChange={(e) => setCustomSugar(Number(e.target.value))}
                            className="w-14 bg-[#0a2352] border border-[#036bfc]/45 rounded-lg px-2 py-1 font-mono text-white"
                          />
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={customCarbonated}
                            onChange={(e) => setCustomCarbonated(e.target.checked)}
                            className="accent-[#036bfc]"
                          />
                          <span>С газом</span>
                        </label>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddCustomDrink}
                        className="px-4 py-1.5 rounded-xl bg-[#036bfc] text-white font-bold text-xs cursor-pointer"
                      >
                        Добавить
                      </button>
                    </div>
                  </div>
                )}

                {/* Поиск и категории */}
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Найти напиток или магазин (Оболонь, Revo, Jack Daniel's, Nemiroff, АТБ, Сільпо)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#041029]/90 border border-[#036bfc]/40 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-blue-200/40 focus:border-[#338bff] focus:outline-none"
                  />

                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {CATEGORY_FILTERS.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategoryFilter(cat.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                          categoryFilter === cat.id
                            ? 'bg-gradient-to-r from-[#036bfc] to-[#1e80ff] text-white shadow-md shadow-[#036bfc]/25'
                            : 'bg-[#041029]/75 text-blue-200/75 border border-[#036bfc]/25 hover:text-white'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ВИЗУАЛЬНАЯ СЕТКА КАРТОЧЕК С КАРТИНКАМИ НАПИТКОВ */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[540px] overflow-y-auto pr-1">
                  {filteredCatalog.map((item) => {
                    const isSelected = inspectedDrink?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleInspectDrink(item)}
                        className={`group relative rounded-2xl p-3.5 border transition-all cursor-pointer flex flex-col items-center text-center justify-between ${
                          isSelected
                            ? 'bg-gradient-to-b from-[#036bfc]/35 to-[#06183a] border-[#338bff] shadow-lg shadow-[#036bfc]/25 scale-[1.01]'
                            : 'bg-[#041029]/80 border-[#036bfc]/25 hover:border-[#036bfc]/70 hover:bg-[#071a3f]'
                        }`}
                      >
                        {/* Верхний бейдж крепости и супермаркета */}
                        <div className="w-full flex items-center justify-between text-[10px] font-mono mb-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-[#0a2352] text-blue-200">
                            {item.stores[0]}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[#036bfc]/25 text-sky-300 font-bold">
                            {item.abv}%
                          </span>
                        </div>

                        {/* КАРТИНКА БУТЫЛКИ / БАНКИ */}
                        <div className="my-1 transform group-hover:scale-105 transition-transform duration-200">
                          <DrinkProductGraphic visual={item.visual} size="lg" />
                        </div>

                        {/* Название и объём */}
                        <div className="w-full mt-2 space-y-1">
                          <div className="text-xs font-bold text-white line-clamp-2 leading-tight min-h-[2rem] flex items-center justify-center">
                            {item.name}
                          </div>
                          <div className="text-[11px] font-mono text-blue-200/70">
                            {item.defaultVol} мл
                          </div>
                        </div>

                        {/* Кнопка быстрого добавления */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInspectDrink(item);
                            handleAddCatalogDrink(item, item.defaultVol);
                          }}
                          className="mt-2.5 w-full py-1.5 rounded-xl bg-[#036bfc]/20 hover:bg-[#036bfc] text-sky-200 hover:text-white border border-[#036bfc]/40 text-xs font-bold transition cursor-pointer"
                        >
                          + Добавить
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ================= ВКЛАДКА 2: ОТЗУМЛЕННЫЙ ГРАФИК BAC И СОВМЕСТИМОСТЬ ================= */}
        {activeTab === 'curve' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5">
                <div className="text-xs text-blue-200/70 mb-1">Пик опьянения (BAC)</div>
                <div className="text-3xl font-extrabold font-mono text-white">
                  {simulation.peakBac.toFixed(2)} ‰
                </div>
                <div className="text-xs text-sky-300 mt-1">
                  В {formatTimeFromOffset(startTime, simulation.peakMinute)}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5">
                <div className="text-xs text-blue-200/70 mb-1">Полное протрезвление</div>
                <div className="text-3xl font-extrabold font-mono text-emerald-300">
                  {simulation.totalEthanolGrams > 0
                    ? formatTimeFromOffset(startTime, simulation.soberMinute)
                    : '—'}
                </div>
                <div className="text-xs text-blue-200/70 mt-1">
                  Через {(simulation.soberMinute / 60).toFixed(1)} ч от старта
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5">
                <div className="text-xs text-blue-200/70 mb-1">Всего чистого спирта</div>
                <div className="text-3xl font-extrabold font-mono text-sky-300">
                  {simulation.totalEthanolGrams.toFixed(1)} г
                </div>
                <div className="text-xs text-amber-200/85 mt-1">
                  + {Math.round(simulation.totalSugarGrams)} г сахара
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5">
                <div className="text-xs text-blue-200/70 mb-1">Твой личный порог</div>
                <div className="text-3xl font-extrabold font-mono text-white">
                  {personalThresholdGrams} г
                </div>
                <div className="text-xs mt-1">
                  {simulation.totalEthanolGrams > personalThresholdGrams ? (
                    <span className="text-rose-300 font-semibold">
                      Превышен на{' '}
                      {(simulation.totalEthanolGrams - personalThresholdGrams).toFixed(0)} г
                    </span>
                  ) : (
                    <span className="text-emerald-300 font-semibold">В пределах твоей нормы</span>
                  )}
                </div>
              </div>
            </div>

            {/* Отзумленный график */}
            <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-6 space-y-4 shadow-xl shadow-[#020a1c]/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    Обзорный график концентрации алкоголя (16 часов)
                  </h2>
                  <p className="text-xs text-blue-200/75">
                    Показывает полный цикл от старта пьянки до полного выведения этанола из крови
                  </p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-xl bg-[#041029] text-sky-300 border border-[#036bfc]/35 self-start">
                  Шаг сетки: 2 часа
                </span>
              </div>
              {renderBacChart()}
            </section>

            {/* Совместимость напитков */}
            <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-6 space-y-4 shadow-xl shadow-[#020a1c]/40">
              <h2 className="text-lg font-extrabold text-white">
                Анализ смешивания выбранных напитков
              </h2>

              {mixingWarnings.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-950/35 border border-emerald-400/35">
                  <div className="text-sm font-bold text-emerald-300">
                    Конфликтов смешивания не обнаружено
                  </div>
                  <p className="text-xs text-blue-100/80 mt-1">
                    Выбранные напитки хорошо сочетаются между собой и не создают химического удара по желудку.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mixingWarnings.map((w, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border ${
                        w.level === 'danger'
                          ? 'bg-rose-950/40 border-rose-400/45'
                          : 'bg-amber-950/35 border-amber-400/45'
                      }`}
                    >
                      <div
                        className={`text-sm font-bold ${
                          w.level === 'danger' ? 'text-rose-200' : 'text-amber-200'
                        }`}
                      >
                        {w.title}
                      </div>
                      <p className="text-xs text-blue-100/85 mt-1.5 leading-relaxed">{w.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ================= ВКЛАДКА 3: РАЗБОР УТРА И РЕЙТИНГ ================= */}
        {activeTab === 'morning' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-6">
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-4">
                <h2 className="text-base font-extrabold text-white">
                  Утренний чек-ин и калибровка
                </h2>

                <div className="bg-[#041029]/80 p-4 rounded-2xl border border-[#036bfc]/30 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-blue-200/75">Самочувствие наутро:</span>
                    <span className="font-mono font-extrabold text-base text-sky-300">
                      {morningScore} / 10
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={morningScore}
                    onChange={(e) => {
                      setMorningScore(Number(e.target.value));
                      setCalibrationApplied(false);
                    }}
                    className="w-full accent-[#036bfc] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-blue-200/60">
                    <span>1 — Разъебало</span>
                    <span>5 — Терпимо</span>
                    <span>10 — Свежая голова</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-blue-200/75">Отметь симптомы наутро:</div>
                  {SYMPTOMS_LIST.map((sym) => {
                    const checked = selectedSymptoms.includes(sym.id);
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => toggleSymptom(sym.id)}
                        className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                          checked
                            ? 'bg-rose-950/45 border-rose-400/50 text-white'
                            : 'bg-[#041029]/70 border-[#036bfc]/25 text-blue-200/75 hover:border-[#036bfc]/50'
                        }`}
                      >
                        <span className="text-xs font-medium">{sym.label}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                            checked ? 'bg-rose-500 text-white' : 'border border-[#036bfc]/50'
                          }`}
                        >
                          {checked ? '✓' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleCalibrateProfile}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#036bfc] to-[#1e80ff] hover:from-[#1a7aff] hover:to-[#338bff] text-white font-bold text-xs shadow-lg shadow-[#036bfc]/25 transition cursor-pointer"
                >
                  {calibrationApplied
                    ? 'Личный порог и рейтинг обновлены!'
                    : 'Сохранить и откалибровать мой профиль'}
                </button>
              </section>

              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-5 space-y-3">
                <h2 className="text-base font-extrabold text-white">Личный рейтинг напитков</h2>
                <div className="space-y-2.5">
                  {drinkRatings.map((item, idx) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-[#041029]/80 border border-[#036bfc]/25 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-white">
                          <span className="font-mono text-sky-400 mr-1.5">#{idx + 1}</span>
                          {item.name}
                        </div>
                        <p className="text-[11px] text-blue-200/65 mt-0.5">{item.note}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`text-sm font-mono font-extrabold ${
                            item.score >= 7.5
                              ? 'text-emerald-300'
                              : item.score >= 5
                              ? 'text-amber-300'
                              : 'text-rose-300'
                          }`}
                        >
                          {item.score}/10
                        </div>
                        <div className="text-[10px] text-blue-200/50">пьянок: {item.sessions}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <section className="bg-gradient-to-br from-[#0a2352] to-[#061636] border border-[#036bfc]/35 rounded-3xl p-6 space-y-5">
                <div className="border-b border-[#036bfc]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                      Биохимический разбор
                    </span>
                    <h2 className="text-lg font-extrabold text-white mt-0.5">
                      Почему наутро именно такое состояние
                    </h2>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#041029] border border-[#036bfc]/40 text-xs font-mono">
                    Норма: <span className="text-sky-300 font-bold">{personalThresholdGrams} г</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {morningDiagnosis.causes.map((cause, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#041029]/85 border border-[#036bfc]/30 space-y-1.5"
                    >
                      <div className="text-sm font-bold text-rose-300">{cause.title}</div>
                      <p className="text-xs text-blue-100/85 leading-relaxed">{cause.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Что сделать для восстановления:
                  </h3>
                  {morningDiagnosis.recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-400/35 text-xs text-blue-50 leading-relaxed"
                    >
                      ✓ {rec}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      {/* ПЛАВАЮЩИЙ НЕНАВЯЗЧИВЫЙ ВИДЖЕТ МИКРО-ПОДСКАЗОК */}
      <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-md z-40 pointer-events-none flex justify-end">
        <button
          type="button"
          onClick={cycleNextTip}
          title="Нажми для следующей подсказки"
          className="pointer-events-auto group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#081f4d]/95 hover:bg-[#0b2966] backdrop-blur-xl border border-[#338bff]/40 shadow-xl shadow-black/50 transition-all cursor-pointer text-left"
        >
          <span className="w-2 h-2 rounded-full bg-[#338bff] animate-pulse shrink-0" />
          <span
            className={`text-[11px] sm:text-xs text-blue-50 font-medium leading-snug transition-opacity duration-300 ${
              tipVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {MICRO_TIPS[tipIndex]}
          </span>
          <span className="text-xs font-mono text-sky-300 shrink-0 pl-1">↻</span>
        </button>
      </div>
    </div>
  );
}