/* Вебинары и плейлисты преподавателей на YouTube. k: pl — плейлист, v — видео, ch — канал. l — уроки приложения, к которым относится запись (пусто — весь курс). */
window.WEB = {
  rus: [
    { k: "pl", t: "ЕГЭ по русскому: разбор всех заданий", u: "https://www.youtube.com/playlist?list=PLqnR4tbyBvPi9BJG2fTKg6jQ4K4tmKJhp", n: "Плейлист с разбором заданий по порядку, включая сочинение.", l: [] },
    { k: "pl", t: "Разбор заданий ЕГЭ по русскому языку 2026", u: "https://www.youtube.com/playlist?list=PLJ_GrB7SDYlUiP-kVoCR0fsTG4TFG-fJa", n: "Подробные разборы всех типов заданий.", l: [] },
    { k: "v", t: "Разбор демоверсии ЕГЭ 2026 по русскому языку", u: "https://www.youtube.com/watch?v=ii9GfRlMhqg", n: "Полное решение демоверсии — хорошо смотреть в начале и в конце подготовки.", l: [] },
    { k: "v", t: "Все прототипы заданий 1–3 за 2 часа", u: "https://www.youtube.com/watch?v=E-YEJsUJDVc", n: "Вебинар по работе с текстом: основная мысль, средства связи, лексика.", l: ["text", "lex"] },
    { k: "pl", t: "Задания 9 и 12: корни и суффиксы", u: "https://www.youtube.com/playlist?list=PLqnR4tbyBvPgxX6-v0BK9oDZODihFii8h", n: "Отдельный плейлист по орфографии корней и суффиксов.", l: ["korni", "suff"] },
    { k: "v", t: "Шпаргалка для всех заданий ЕГЭ по русскому", u: "https://www.youtube.com/watch?v=oDDRD7D1vPA", n: "Вебинар, на котором собирают опорный конспект по всему экзамену.", l: ["orfo", "nn", "ne", "punct"] }
  ],
  mat: [
    { k: "v", t: "Пошаговый план подготовки с нуля к профильной математике", u: "https://www.youtube.com/watch?v=KZhu77M570k", n: "С чего начать и в каком порядке проходить темы.", l: [] },
    { k: "v", t: "Все темы ЕГЭ по профильной математике", u: "https://www.youtube.com/watch?v=S_cc-UzSUwo", n: "Обзор всех тем экзамена в одном вебинаре.", l: [] },
    { k: "v", t: "Подготовка с нуля к профильной математике", u: "https://www.youtube.com/watch?v=L75-VV2GEe4", n: "Большой вебинар для тех, кто начинает с базы.", l: ["calc", "eq"] },
    { k: "v", t: "Все задания №10 с полного нуля", u: "https://www.youtube.com/watch?v=dCr68FeHlow", n: "Графики функций: как находить коэффициенты.", l: ["func"] },
    { k: "pl", t: "Разборы вариантов СтатГрад (профиль)", u: "https://www.youtube.com/playlist?list=PL9fq9LXDbg4VrWxplXRz3tHG70e_3Dw_r", n: "Полные разборы тренировочных вариантов — для практики всего экзамена.", l: [] },
    { k: "ch", t: "Канал «Школа Пифагора»", u: "https://www.youtube.com/@pifagor1", n: "Вебинары по алгебре и геометрии, стримы с разбором вариантов.", l: ["plan", "stereo", "trig", "deriv"] },
    { k: "ch", t: "Канал «Профильная математика ЕГЭ» (Умскул)", u: "https://www.youtube.com/@umschmath", n: "Бесплатные вебинары и разборы заданий.", l: ["econ", "param", "ineq", "log"] }
  ],
  fiz: [
    { k: "pl", t: "Физика с репетитором: подготовка к ЕГЭ 2026", u: "https://www.youtube.com/playlist?list=PL04PdldMcAURxNdX3gH4TNZ5ULbFWo7pL", n: "Видеокурс из 40 занятий по всем темам экзамена — можно идти по порядку.", l: [] },
    { k: "pl", t: "ЕГЭ физика 2027: разбор реальных заданий", u: "https://www.youtube.com/playlist?list=PL4tNvuXD6aOb4b8k_qcOxqwme0hk9ST6a", n: "Разборы заданий всех типов: механика, МКТ, термодинамика и другие.", l: [] },
    { k: "pl", t: "Курс по первой части ЕГЭ по физике", u: "https://www.youtube.com/playlist?list=PLEyrEa4xNoBIbhlwW1DvS0HxbrYH93_KB", n: "Разбор всех заданий первой части по номерам.", l: [] },
    { k: "pl", t: "Физика: ЕГЭ — все темы 7–11 классов", u: "https://www.youtube.com/playlist?list=PLaKbk_h8qvj_Ut2Y3YOr0ZI4zl2Vy3nxm", n: "Подойдёт, чтобы закрыть пробелы в школьной теории.", l: ["kin", "dyn", "stat", "cons", "osc", "mkt", "td", "es", "dc", "mag", "ind", "opt"] },
    { k: "v", t: "Вся теория для ЕГЭ по физике за 5 часов", u: "https://www.youtube.com/watch?v=fwmcgxiDjkQ", n: "Механика, МКТ, электричество и все основные формулы одним вебинаром.", l: ["kin", "dyn", "cons", "mkt", "td", "dc"] }
  ],
  inf: [
    { k: "pl", t: "ЕГЭ информатика 2027: быстрые разборы заданий 1–27", u: "https://www.youtube.com/playlist?list=PLa2Ie7RlCO_PmixwJMuVQiGqepMW6eAcV", n: "Каждое задание экзамена в отдельном видео.", l: [] },
    { k: "pl", t: "ЕГЭ информатика 2026: разбор реальных заданий", u: "https://www.youtube.com/playlist?list=PLFzCAD7_42DxsC5Q0Jsh9vTfQ_3c38kO8", n: "Разбор всех типов заданий и гайды по сложным номерам.", l: [] },
    { k: "pl", t: "Python для ЕГЭ: задачи с Pythontutor", u: "https://www.youtube.com/playlist?list=PLa2Ie7RlCO_NRVR3cOD2xDqK4mbRpWKBX", n: "Строки, списки, функции, рекурсия, словари и множества.", l: ["python", "algo"] },
    { k: "v", t: "Все задания №9 — полный разбор", u: "https://www.youtube.com/watch?v=-iRs_73XoKE", n: "Электронные таблицы, решение на Python.", l: ["sheet"] },
    { k: "v", t: "Все типы задания 15 на Python", u: "https://www.youtube.com/watch?v=1vyRjUx8Mhs", n: "Логика: перебор и проверка выражений кодом.", l: ["logic"] },
    { k: "v", t: "Разбор задания 17 на Python", u: "https://www.youtube.com/watch?v=kGFStSZRk5k", n: "Обработка последовательностей из файла.", l: ["files"] },
    { k: "v", t: "Разбор задания 24 на Python", u: "https://www.youtube.com/watch?v=ghFBQekGx3g", n: "Работа со строками из файла.", l: ["files"] }
  ],
  him: [
    { k: "pl", t: "ЕГЭ химия 2027: разбор всех заданий", u: "https://www.youtube.com/playlist?list=PLnwUSrER7R1q0Bmyale6D4dRObs8ocFv5", n: "Все номера экзамена по порядку.", l: [] },
    { k: "v", t: "Химия ЕГЭ с нуля за 10 часов", u: "https://www.youtube.com/watch?v=T2-kXr0MihI", n: "Теория и практика по заданиям 1–5, 10, 19–21, 23, 25–27.", l: [] },
    { k: "v", t: "Вся общая химия с нуля за 3 часа (часть 1)", u: "https://www.youtube.com/watch?v=U1wyuJl6zlM", n: "Строение атома, связь, реакции.", l: ["atom", "bond", "react"] },
    { k: "v", t: "Вся общая химия: задания 1–5", u: "https://www.youtube.com/watch?v=hB3s3KPjteo", n: "Периодический закон и свойства элементов.", l: ["atom"] },
    { k: "pl", t: "Теория по органической химии", u: "https://www.youtube.com/playlist?list=PLGYa-97puHp4nQBuRyEz1ogC9Y4Ci3avD", n: "Вся теория для заданий по органике.", l: ["org1", "org2"] }
  ],
  bio: [
    { k: "pl", t: "Теория для ЕГЭ по биологии 2027", u: "https://www.youtube.com/playlist?list=PLHv-DUIRTzJ4bNfkUTz4qPbEb1vJuAqs_", n: "Большие вебинары с теорией по модулям курса.", l: [] },
    { k: "pl", t: "Теория для ЕГЭ по биологии 2026", u: "https://www.youtube.com/playlist?list=PLkgaeU2Tzrh5CpaOyZ9O89MvOV4UVDMqO", n: "Ключевая теория по всем разделам.", l: [] },
    { k: "pl", t: "ЕГЭ биология 2027: разбор всех заданий", u: "https://www.youtube.com/playlist?list=PLkgaeU2Tzrh7jvZSEselwC6VuoosBe5Jc", n: "Подробно по каждому номеру.", l: [] },
    { k: "pl", t: "Генетика и селекция", u: "https://www.youtube.com/playlist?list=PLMbuqBkJh9a54lJtLsYAL595P4N-brE84", n: "Решение генетических задач, в том числе сложных.", l: ["gen", "var"] },
    { k: "pl", t: "Ботаника", u: "https://www.youtube.com/playlist?list=PLMbuqBkJh9a5KUhQfDhk07SSAsnF8mklX", n: "Записи открытых вебинаров: фотосинтез, циклы растений.", l: ["syst", "metab"] },
    { k: "pl", t: "Анатомия", u: "https://www.youtube.com/playlist?list=PLMbuqBkJh9a5I_x_VInKL_Cfh2uka6p_b", n: "Строение и работа органов человека.", l: ["human"] },
    { k: "v", t: "Методы биологии", u: "https://www.youtube.com/watch?v=8u3f3BJ5qu8", n: "Короткий урок к первому заданию.", l: ["method"] },
    { k: "v", t: "Разбор открытого варианта ФИПИ", u: "https://www.youtube.com/watch?v=rApHOvhmHZc", n: "Полный вариант от начала до конца.", l: [] }
  ],
  obsh: [
    { k: "pl", t: "Полный бесплатный курс подготовки к ЕГЭ по обществознанию", u: "https://www.youtube.com/playlist?list=PLSG9hd_TnN_Dt_ZWSMREwot6ASdt7Im1t", n: "Курс по всем блокам — можно проходить по порядку.", l: [] },
    { k: "pl", t: "ЕГЭ обществознание 2027", u: "https://www.youtube.com/playlist?list=PLJweu5DI9UGJukq6krwlKQGY_P4PSA2Qz", n: "Вебинары по сложным темам.", l: [] },
    { k: "pl", t: "ЕГЭ обществознание: видеоуроки по темам", u: "https://www.youtube.com/playlist?list=PLsxe1Vo5wvZYeSzLfaHJnjrywkipdi3uE", n: "Последовательный курс видеоуроков.", l: ["man", "cult", "soc", "pol", "econ"] },
    { k: "pl", t: "Право для ЕГЭ по обществознанию", u: "https://www.youtube.com/playlist?list=PLJweu5DI9UGInNPvJok8IA7ZyEhTTU4u1", n: "Отрасли права, Конституция, ответственность.", l: ["law", "const"] },
    { k: "v", t: "Решаем 100 заданий ЕГЭ по обществознанию", u: "https://www.youtube.com/watch?v=bPNmKuzpQG4", n: "Большая тренировка для закрепления.", l: ["part2"] }
  ],
  ist: [
    { k: "pl", t: "ЕГЭ по истории 2026: разбор всех заданий", u: "https://www.youtube.com/playlist?list=PLm8UzVdjiIksp8R5CXvu3OR4OFSDZhd1O", n: "Все номера экзамена и советы по подготовке.", l: [] },
    { k: "pl", t: "Вебинары для подготовки к ЕГЭ по истории", u: "https://www.youtube.com/playlist?list=PLJbhQmV3xU5jmwFiSKMBRLgYxwGRQ3m5a", n: "Записи бесплатных вебинаров по периодам и заданиям.", l: [] },
    { k: "pl", t: "Как подготовиться к ЕГЭ по истории с нуля", u: "https://www.youtube.com/playlist?list=PLm8UzVdjiIkuTXtxRXWylET7lOegMWVdO", n: "Для старта подготовки.", l: ["rus1", "rus2", "moscow"] },
    { k: "v", t: "Решение полного варианта ЕГЭ 2026 по истории", u: "https://www.youtube.com/watch?v=axR86bULDaI", n: "Весь вариант с объяснениями.", l: [] },
    { k: "ch", t: "Канал «История ЕГЭ» (Умскул)", u: "https://www.youtube.com/channel/UC1Cs3bItwv5KGAjQj7Z_IrQ", n: "Бесплатные вебинары по периодам.", l: ["xvii", "peter", "cat2", "xix1", "xix2", "xx1", "ussr1", "ww2", "ussr2", "rf", "cult"] }
  ],
  lit: [
    { k: "pl", t: "ЕГЭ литература 2026: разбор реальных заданий", u: "https://www.youtube.com/playlist?list=PLirlAARh9g0xSumr3SMXz7TrIZtFzfw_2", n: "Разборы сочинений (№4, 5, 10, 11) и других заданий.", l: ["essay"] },
    { k: "v", t: "Разбор демоверсии ЕГЭ 2026 по литературе", u: "https://www.youtube.com/watch?v=7AiaAwLSoBw", n: "Все задания демоверсии.", l: [] },
    { k: "v", t: "Роды, жанры и направления", u: "https://www.youtube.com/watch?v=nIa63hVATbI", n: "Теория литературы для первой части.", l: ["theory"] },
    { k: "ch", t: "Канал «Юля Литра»: эфиры по произведениям", u: "https://www.youtube.com/@litra_el/streams", n: "Бесплатные эфиры по сложным произведениям программы.", l: ["golden1", "golden2", "big", "poetry19", "late19", "silver", "prose20", "war", "late20", "old"] },
    { k: "ch", t: "Канал «Литература ЕГЭ Турбо»", u: "https://www.youtube.com/channel/UCMF-M9Yi8CJJrBEn4fheF5Q", n: "Бесплатные вебинары и короткие разборы.", l: [] }
  ],
  geo: [
    { k: "pl", t: "Разбор всех заданий 1 части ЕГЭ по географии 2026", u: "https://www.youtube.com/playlist?list=PLF7eOZfpFHwtqb_3khBFCR_0hQs2TY-Am", n: "Каждое задание первой части.", l: [] },
    { k: "pl", t: "Разбор всех заданий 2 части ЕГЭ по географии 2026", u: "https://www.youtube.com/playlist?list=PLF7eOZfpFHwudAmC9YPnr1YHAzopdaPXW", n: "Развёрнутые ответы и расчётные задачи.", l: ["maps", "pop", "atmo"] },
    { k: "pl", t: "Вебинары по географии", u: "https://www.youtube.com/playlist?list=PLl3VXMNpggB1gk0UaveNZKLsrra-ZJnSo", n: "Записи вебинаров по темам курса.", l: ["nature", "ruecon", "world", "hydro", "eco"] },
    { k: "ch", t: "Канал «География ЕГЭ» (Умскул)", u: "https://www.youtube.com/channel/UC6rf4BRE6wNpvqU0BdzdcSg", n: "Разборы заданий по сборнику ФИПИ.", l: [] },
    { k: "v", t: "Типичные ошибки на ЕГЭ по географии", u: "https://www.youtube.com/watch?v=G8sGyY3Jdgg", n: "Вебинар эксперта: где чаще всего теряют баллы.", l: [] }
  ],
  eng: [
    { k: "pl", t: "ЕГЭ по английскому 2026: разбор всех заданий", u: "https://www.youtube.com/playlist?list=PLcguv5bIb7R9N94STe5ly4g02Hstluk_p", n: "Все задания письменной и устной части.", l: ["reading", "letter", "essay"] },
    { k: "pl", t: "Грамматика и лексика для ЕГЭ по английскому", u: "https://www.youtube.com/playlist?list=PLcguv5bIb7R_uKPk19pKTNafO01iaxavM", n: "Понятные объяснения грамматики.", l: ["tenses", "passive", "cond", "modal"] },
    { k: "pl", t: "Лексика: задания 30–36", u: "https://www.youtube.com/playlist?list=PLcguv5bIb7R_XrVSz7_BQbFmm1cxg_GSj", n: "Лексика и типовые номера экзамена.", l: ["vocab", "wordform"] },
    { k: "v", t: "Задания 1 и 3 устной части (демоверсия 2026)", u: "https://www.youtube.com/watch?v=S3BVDOaXynw", n: "Чтение вслух и интервью.", l: ["speaking"] },
    { k: "v", t: "Готовимся к ЕГЭ: английский язык (лекция МПГУ)", u: "https://www.youtube.com/watch?v=q5SnBa9v_oA", n: "Лекция преподавателей университета.", l: [] }
  ]
};

/* Главное видео урока: «предмет.урок» → [название, YouTube id]. Все уроки ведут живые преподаватели. */
window.LESSON_VIDEO = {
  "fiz.kin": ["Вся кинематика за час", "weFo9PZTh94"],
  "fiz.dyn": ["Динамика с нуля за 1 час", "e4oSEAMS4eM"],
  "fiz.stat": ["Вся статика за один вебинар", "Iq6EdTdrMN0"],
  "fiz.cons": ["Законы сохранения и механические колебания", "XoAZS60FswA"],
  "fiz.osc": ["Механические колебания за час", "Z5Wg6QccJvg"],
  "fiz.mkt": ["Все задачи по МКТ в ЕГЭ", "T0-VCrlgnEE"],
  "fiz.td": ["Первый закон термодинамики. КПД", "yMQ8WX67Kig"],
  "fiz.es": ["Электростатика с нуля за 1 час", "qY-IWSLnbLE"],
  "fiz.dc": ["Законы постоянного тока. Закон Ома", "yLwlPoqp0Co"],
  "fiz.mag": ["Магнитное поле. Сила Ампера и Лоренца", "CAnfa1m96OQ"],
  "fiz.ind": ["Электромагнитные колебания за 60 минут", "zt-iT9WdH18"],
  "fiz.opt": ["Геометрическая и волновая оптика", "5zNIqeWZvrg"],
  "fiz.sto": ["Теория относительности + решение задач", "2soM1phy_qs"],
  "fiz.qnt": ["Квантовая физика. Фотоэффект", "mhlMPdqtMws"],
  "fiz.nuc": ["Ядерная физика. Альфа-, бета-, гамма-распады", "HYv6Y83o0vs"],
  "fiz.meth": ["Погрешность в ЕГЭ по физике", "lqBYqb7bT9U"],
  "mat.calc": ["Преобразование и вычисление значений выражений", "yYhuIyPEEXM"],
  "mat.eq": ["Все прототипы задания 6 из банка ФИПИ", "exvp8e-edcc"],
  "mat.log": ["Логарифмы с нуля + ДЗ", "iGLQTAsWZ3Q"],
  "mat.trig": ["Вебинар: вся тригонометрия до №13 второй части", "lQVf609_CMk"],
  "mat.ineq": ["Метод интервалов с нуля + ДЗ", "SgcaTkNj5VY"],
  "mat.func": ["Все задания №10 с полного нуля", "dCr68FeHlow"],
  "mat.deriv": ["Производная в ЕГЭ. Вебинар", "-9vj5CwtFIQ"],
  "mat.prob": ["Теория вероятностей за 60 минут", "QyOh8pQx3Ag"],
  "mat.text": ["Все текстовые задачи №9 из банка ФИПИ", "4TR-7Cyp0Ts"],
  "mat.plan": ["Планиметрия с нуля за 2 часа", "Gw49qX6ld1I"],
  "mat.stereo": ["Стереометрия с нуля и до уровня ЕГЭ", "eJAc8z0DjrY"],
  "mat.econ": ["Экономическая задача с нуля: все типы", "OuBw29MOOn8"],
  "mat.param": ["Параметр с нуля. Вебинар №1", "fesAddbIktY"],
  "mat.numth": ["Теория чисел с нуля", "CQ9JLlNSSbU"],
  "rus.orfo": ["Задание 4: ударения", "QkMbH8WKqGY"],
  "rus.lex": ["Решаем вместе: задание 5, паронимы", "SfC-Liw_ofE"],
  "rus.morph": ["Задание 7: морфологические нормы", "WDgYu5vRLkw"],
  "rus.synt": ["Решаем вместе: задание 8, грамматические ошибки", "tTnBClq4ZBU"],
  "rus.korni": ["Решаем вместе: задание 9, гласные в корне", "nLUsoh_5k-4"],
  "rus.prist": ["Решаем вместе: задание 10, приставки", "LO_JlGYp2cE"],
  "rus.suff": ["Решаем вместе: задание 11, суффиксы", "UU-u62UNpRo"],
  "rus.ne": ["Решаем вместе: задание 13, НЕ со словами", "D9P57BSXSuw"],
  "rus.slitno": ["Решаем вместе: задание 14, слитно и раздельно", "RMbZaG-NO4w"],
  "rus.nn": ["Решаем вместе: задание 15, Н и НН", "dtsjk5hHDWo"],
  "rus.punct": ["Пунктуация: задания 16–21 за час", "leDZ7RMLN7I"],
  "rus.text": ["Все прототипы заданий 1–3 за 2 часа", "E-YEJsUJDVc"],
  "rus.sred": ["Решаем вместе: задание 26, средства выразительности", "P-6QTuehOQA"],
  "rus.soch": ["Сочинение: вводный вебинар, структура и критерии", "Knf8Jsymykk"],
  "inf.numsys": ["Все типы задания 14: системы счисления", "IHg306lRPhQ"],
  "inf.info": ["Кодирование информации: №4, 7, 11 с нуля", "TZi_Pjq00ig"],
  "inf.logic": ["Задание 2 с помощью Python", "1NGYxJpIG5o"],
  "inf.graphs": ["Разбор задания 1: графы", "E-bgR7pOiA8"],
  "inf.sheet": ["Все задания №9: электронные таблицы", "-iRs_73XoKE"],
  "inf.python": ["Python для ЕГЭ: курс задач", "https://www.youtube.com/playlist?list=PLa2Ie7RlCO_NRVR3cOD2xDqK4mbRpWKBX"],
  "inf.algo": ["Рекурсия и рекуррентные выражения: задание 16", "DeSfEsWi_Ds"],
  "inf.files": ["Разбор задания 17 на Python", "kGFStSZRk5k"],
  "inf.games": ["Задания 19–21: теория игр", "q2BronpK504"],
  "inf.net": ["Задание 13: IP-адреса и маски", "x3YwJobvWUU"],
  "inf.comb": ["Все задания №8 с реальных ЕГЭ", "j4NyxJCQlk0"]
};
