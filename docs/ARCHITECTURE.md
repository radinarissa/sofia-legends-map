# Архитектура

## Клиент-сървър

Клиентът и сървърът са отделни приложения, които си говорят с JSON по HTTP.

```mermaid
flowchart LR
  subgraph Client["Клиент: React + TypeScript (Vite)"]
    Pages["Страници"] --> Components["Компоненти (MUI + Tailwind)"]
    Pages --> Hooks["Custom hooks (React Query)"]
    Components --> Hooks
    Hooks --> Axios["Axios инстанция<br/>+ JWT interceptor"]
  end

  Axios -- "HTTP заявки, JSON" --> Router

  subgraph Server["Сървър: Node.js + Express"]
    Router["Routes<br/>/api/legends, /api/auth, ..."] --> Middleware["Middleware<br/>requireAuth, requireAdmin, validateId"]
    Middleware --> Models["Mongoose модели<br/>с валидация"]
    Router --> ErrorHandler["errorHandler"]
  end

  Models --> DB[("MongoDB Atlas")]
```

## Пътят на една заявка: филтриране на картата

```mermaid
sequenceDiagram
  actor U as Потребител
  participant F as FilterPanel
  participant P as MapPage
  participant H as useGetLegends
  participant S as Express
  participant D as MongoDB

  U->>F: избира категория "Тунели"
  F->>P: onChange(filters)
  P->>P: useLegendFilters записва ?category=tunnels в адреса
  P->>P: useDebounce изчаква 300 ms
  P->>H: useGetLegends({ category: ["tunnels"] })
  alt има го в кеша
    H-->>P: данните веднага
  else няма го
    H->>S: GET /api/legends?category=tunnels
    S->>D: Legend.find({ status: "approved", category: { $in: ["tunnels"] } })
    D-->>S: легендите
    S-->>H: JSON
    H-->>P: data
  end
  P-->>U: маркерите и списъкът се обновяват
```

## База данни

```mermaid
erDiagram
  USER ||--o{ LEGEND : "предлага"
  USER ||--o{ COMMENT : "пише"
  USER ||--o{ RATING : "дава"
  USER }o--o{ LEGEND : "има в любими"
  LEGEND ||--o{ COMMENT : "има"
  LEGEND ||--o{ RATING : "има"
  ROUTE }o--o{ LEGEND : "минава през"

  USER {
    string name
    string email "уникален"
    string password "bcrypt хеш"
    string role "user или admin"
    ObjectId[] favorites
  }
  LEGEND {
    string slug "уникален"
    string title
    string fullStory
    number lat
    number lng
    string category
    string era
    number scariness "1 до 5"
    string credibility
    string status "pending, approved, rejected"
    number ratingAverage
    ObjectId author
  }
  COMMENT {
    ObjectId legend
    ObjectId author
    string text "2 до 1000 символа"
  }
  RATING {
    ObjectId legend
    ObjectId user
    number value "1 до 5, уникален за legend+user"
  }
  ROUTE {
    string slug "уникален"
    string title
    string travelMode "walking или transit"
    ObjectId[] legends "подредени спирки"
  }
```

## Сигурност

| Защита | Къде |
|---|---|
| Паролите се пазят като bcrypt хеш | `models/User.js`, `pre("save")` |
| Паролата никога не се връща към клиента | `select: false` и `toJSON` в `User.js` |
| JWT токен за всяка защитена заявка | `middleware/auth.js`, `requireAuth` |
| Само администратор модерира | `middleware/auth.js`, `requireAdmin` |
| Само авторът редактира свой коментар или легенда | проверка `author === req.user.id` в routes |
| Клиентът не може да зададе `status`, `author` или `slug` | `pickLegendFields` в `routes/legends.js` |
| Защита от NoSQL injection | `String(...)` върху данните от заявката |
| Тайните не са в Git | `.env` е в `.gitignore`; в репото е само `.env.example` |
| Сървърът приема заявки само от клиента | `cors({ origin: CLIENT_URL })` |

## Състояние в клиента

| Какво | Къде се пази | Защо |
|---|---|---|
| Данни от сървъра | Кешът на React Query | Кеширане, повторни опити, споделяне между компоненти |
| Влезлият потребител | `AuthProvider` + кеш `["me"]` | Достъпен от всяка страница |
| Токенът | `localStorage` | Остава след презареждане |
| Филтрите на картата | Адресът (`?category=...`) | Могат да се споделят като линк |
| Нощен режим | `ThemeModeProvider` + `localStorage` | Остава след презареждане |
| Полета във форми | `useState` в компонента | Нужни са само на тази страница |