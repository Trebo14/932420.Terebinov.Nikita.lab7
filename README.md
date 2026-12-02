# База данных для статей блога.
Учебная лабораторная работа №7.


## Что реализовано
- Инициализирован проект и установлен пакет `sqlite3` для работы с базой данных.
- Создан модуль `database.js`, который автоматически создает файл БД `database.sqlite` и таблицу `articles` (с полями `id`, `title`, `content`, `is_published`, `published_at`) при первом запуске.
- Логика работы с базой данных вынесена в отдельный модуль `articleModel.js`.
- Реализованы CRUD-функции:
  - `createArticle`
  - `getArticles`
  - `publishArticle`
  - `deleteArticle`
- В `server.js` интегрированы REST-маршруты:
  - `GET /api/articles` - получение статей.
  - `POST /api/articles` - создание новой статьи (черновика).
  - `PUT /api/articles/:id/publish` - публикация статьи.
  - `DELETE /api/articles/:id` - удаление статьи.


## Структура файлов
- `public` 
  - `index.html`
  - `style.css`
  - `script.js`
  - `about.html`
  - `manifest.js`
  - `sw.js`
  - `images/`
    - `lb1.jpg`
    - `ai.jpg`
    - `gd.jpg`
    - `gr.jpg`
    - `hp.jpg`
    - `izt.jpg`
    - `k.jpg`
    - `micro.jpg`
    - `pc.jpg`
    - `sg.jpg`
    - `smon.jpg`
- `examples`
  - `alert1.png`
  - `alert2.png`
  - `alert3.png`
  - `console.png`
  - `console_example.png`
- `.gitignore`
- `README.md`
- `package.json`
- `package-lock.json`
- `server.js`
- `database.js`
- `articleModel.js`


## Запуск
- npm install (порт - 3000)
- rnpm start


## Валидность
- HTML и CSS проверены через W3C Validator, а JS - через jsvalidator: ошибок нет. 
- Контрастность проверена через WebAIM, соотношение не менее 4.5:1.


## Автор
Теребинов Никита, 932420, вариант - 9.