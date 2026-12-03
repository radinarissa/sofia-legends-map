# Легендите на София

Проект по уеб дизайн на React. Интерактивна карта на градските легенди на София: призраци, тайни тунели, проклятия и мистерии от Сердика до днес.

![Начална страница](docs/screenshots/home.png)

## Функционалности

- **Карта** с всички легенди, групиране на близките маркери и иконки по категория
- **Филтри** по категория, епоха, район и страшност, **търсене** и **сортиране**. Филтрите се пазят в адреса и могат да се споделят като линк
- **Групиране** на списъка по район или по епоха
- **Страница на легенда** с пълната история, източници, мини карта и маршрут в Google Maps
- **Регистрация и вход** с JWT
- **Коментари** с редакция и изтриване и **оценки** от 1 до 5
- **Любими** легенди
- **Предложения** от потребители и **модерация** от администратор
- **Нощни разходки**: тематични маршрути, начертани на картата
- **Легенда на деня** и бутон **„Изненадай ме“**
- **Нощен режим**
- Работи на **телефон и десктоп**

## Как проектът покрива изискванията

| № | Изискване | Къде е |
|---|---|---|
| 1 | Компоненти | `client/src/components/`: над 40 преизползваеми компонента, напр. `LegendCard`, `LegendForm` (за добавяне и редакция), `ConfirmDialog`, `FilterPanel` |
| 2 | Маршрутизация | `client/src/App.tsx`: React Router с динамичните `/legends/:slug`, `/routes/:slug`, `/my-legends/:id/edit` и страница 404 |
| 3 | Custom hooks с React Query и Axios | `client/src/hooks/`: всяка заявка е в отделен hook (виж таблицата по-долу) |
| 4 | Данни | Собствен backend: Node.js, Express и MongoDB Atlas |
| 5 | UI библиотека | Material UI: Card, Dialog, Table, TextField, Select, Autocomplete, Slider, Rating, Chip, Drawer, Menu, Accordion, ToggleButton, Snackbar, Alert, Tooltip, Badge |
| 6 | Работа с данни | Филтриране, търсене и сортиране на сървъра; групиране на клиента |
| 7 | Стилизиране | Tailwind CSS и собствени CSS променливи (дизайн токени) с префикс `--app-`; светъл и нощен режим; адаптивно оформление |
| 8 | Състояния на заявките | `Loader` и `ErrorMessage` с бутон „Опитай пак“ на всяка страница с данни |
| 9 | TypeScript | Целият клиент е на TypeScript (`client/src/types/`) |
| 10 | Брой страници | 12 страници (минимумът за 1 човек е 3) |

### Custom hooks по метод

| Метод | Hooks |
|---|---|
| GET | `useGetLegends`, `useGetLegend`, `useGetDistricts`, `useGetDailyLegend`, `useGetRandomLegend`, `useGetMyLegends`, `useGetMyLegend`, `useGetComments`, `useGetMyRating`, `useGetFavorites`, `useGetRoutes`, `useGetRoute`, `useGetAdminLegends`, `useGetMe` |
| POST | `useLogin`, `useRegister`, `useSubmitLegend`, `useAddComment`, `useAddFavorite` |
| PUT | `useUpdateLegend`, `useUpdateComment`, `useRateLegend`, `useReviewLegend` |
| DELETE | `useDeleteComment`, `useRemoveFavorite` |

## Технологии

**Клиент:** React 19, TypeScript, Vite, React Router, TanStack React Query, Axios, Material UI, Tailwind CSS, React Leaflet, react-leaflet-cluster

**Сървър:** Node.js, Express, MongoDB Atlas, Mongoose, JWT (jsonwebtoken), bcryptjs

**Карти:** OpenStreetMap. В нощен режим плочките се потъмняват с CSS филтър.

## Екранни снимки

| Карта с филтри | Страница на легенда |
|---|---|
| ![Карта](docs/screenshots/map.png) | ![Легенда](docs/screenshots/legend.png) |

| Нощна разходка | Модерация |
|---|---|
| ![Маршрут](docs/screenshots/route.png) | ![Модерация](docs/screenshots/admin.png) |

| Телефон | Нощен режим |
|---|---|
| ![Телефон](docs/screenshots/mobile.png) | ![Нощен режим](docs/screenshots/night.png) |

## Структура

```
sofia-legends-map/
├── client/                 React приложението
│   └── src/
│       ├── api/            Axios инстанция, токен, съобщения за грешки
│       ├── components/     Преизползваеми компоненти (по папки)
│       ├── constants/      Надписи на български, SVG иконки
│       ├── context/        AuthProvider, ThemeModeProvider
│       ├── hooks/          Custom hooks (React Query + Axios)
│       ├── pages/          Страниците
│       ├── types/          TypeScript типове
│       └── utils/          Валидация, дати, разстояния
├── server/                 Express API
│   ├── data/               Начални данни: legends.json, routes.json
│   ├── middleware/         requireAuth, requireAdmin, validateId, errorHandler
│   ├── models/             Legend, User, Comment, Rating, Route
│   ├── routes/             API адресите
│   ├── scripts/            seed, seed-routes, make-admin, validate-data
│   └── utils/              slugify
└── docs/                   Документация и екранни снимки
```

Подробно описание на архитектурата, базата данни и сигурността има в [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Инсталация и стартиране

Нужни са [Node.js](https://nodejs.org) 20+ и безплатен акаунт в [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

### 1. Сървър

```bash
cd server
npm install
cp .env.example .env      # попълнете MONGODB_URI и JWT_SECRET
npm run seed              # зарежда легендите (само първия път!)
npm run seed:routes       # зарежда маршрутите
npm run dev               # http://localhost:5000
```

### 2. Клиент

В нов терминал:

```bash
cd client
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

### 3. Администратор

Регистрирайте се в сайта и после:

```bash
cd server
node scripts/make-admin.js вашия@имейл.bg
```

След това излезте и влезте отново, за да получите новата роля.

### Демо профили

За преглед на проекта може да ползвате готовите профили:

| Роля | Имейл | Парола |
|---|---|---|
| Администратор | `admin123@gmail.com` | `admin123` |
| Потребител | `test@test.bg` | `parola123` |

С администратора се вижда страницата **Модерация**: одобряване и отказ на предложените легенди. С потребителя може да се пробват коментари, оценки, любими и предложения.

### Променливи на средата

| Файл | Променлива | Описание |
|---|---|---|
| `server/.env` | `PORT` | Порт на сървъра (5000) |
| `server/.env` | `MONGODB_URI` | Адресът за връзка с MongoDB Atlas |
| `server/.env` | `JWT_SECRET` | Таен ключ за подписване на токените |
| `server/.env` | `CLIENT_URL` | Адресът на клиента (за CORS) |
| `client/.env` | `VITE_API_URL` | Адресът на API-то, напр. `http://localhost:5000/api` |

## API

Колоната „Достъп“ показва кой може да ползва адреса: **всички**, **влязъл** потребител или само **админ**.

### Легенди

| Метод | Адрес | Достъп | Описание |
|---|---|---|---|
| GET | `/api/legends` | всички | Одобрените легенди. Параметри: `category`, `era`, `credibility`, `district`, `minScary`, `maxScary`, `q`, `sort` |
| GET | `/api/legends/districts` | всички | Списък с районите |
| GET | `/api/legends/daily` | всички | Легенда на деня |
| GET | `/api/legends/random?exclude=slug` | всички | Случайна легенда |
| GET | `/api/legends/:slug` | всички | Една легенда с цялата история |
| GET | `/api/legends/mine` | влязъл | Моите предложения |
| GET | `/api/legends/mine/:id` | влязъл | Едно мое предложение |
| POST | `/api/legends` | влязъл | Ново предложение (чака одобрение) |
| PUT | `/api/legends/:id` | влязъл | Редакция на мое чакащо или отказано предложение |

### Потребители

| Метод | Адрес | Достъп | Описание |
|---|---|---|---|
| POST | `/api/auth/register` | всички | Регистрация, връща JWT |
| POST | `/api/auth/login` | всички | Вход, връща JWT |
| GET | `/api/auth/me` | влязъл | Текущият потребител |
| GET | `/api/users/me/favorites` | влязъл | Любимите легенди |
| POST | `/api/users/me/favorites/:legendId` | влязъл | Добавя в любими |
| DELETE | `/api/users/me/favorites/:legendId` | влязъл | Маха от любими |

### Коментари и оценки

| Метод | Адрес | Достъп | Описание |
|---|---|---|---|
| GET | `/api/legends/:legendId/comments` | всички | Коментарите към легенда |
| POST | `/api/legends/:legendId/comments` | влязъл | Нов коментар |
| PUT | `/api/comments/:id` | влязъл | Редакция (само авторът) |
| DELETE | `/api/comments/:id` | влязъл | Изтриване (авторът или админ) |
| PUT | `/api/legends/:legendId/rating` | влязъл | Оценка от 1 до 5 |
| GET | `/api/legends/:legendId/rating/me` | влязъл | Моята оценка |

### Маршрути и модерация

| Метод | Адрес | Достъп | Описание |
|---|---|---|---|
| GET | `/api/routes` | всички | Нощните разходки |
| GET | `/api/routes/:slug` | всички | Една разходка със спирките |
| GET | `/api/admin/legends?status=pending` | админ | Легенди по статус |
| PUT | `/api/admin/legends/:id/status` | админ | Одобрение или отказ (с причина) |

## Източници на легендите

Историите са преразказани със собствени думи. Източниците на всяка легенда са посочени на страницата ѝ. Основни източници: БНР, БНТ, Капитал, Mediapool, Стандарт, Wikipedia, Регионален исторически музей – София.
