# DigitalCardsAPI

API для веб-приложения обмена цифровыми визитными карточками.

## Технологии
- ASP.NET Core 8 (C#)
- Entity Framework Core
- PostgreSQL

## Установка и запуск

### 1. Установи необходимое ПО
- [.NET SDK 8.0+](https://dotnet.microsoft.com/download)
- [PostgreSQL 14+](https://www.postgresql.org/download/)

### 2. Клонируй репозиторий
\`\`\`bash
git clone https://github.com/ТВОЙ_ЛОГИН/DigitalCardsAPI.git
cd DigitalCardsAPI
\`\`\`

### 3. Настрой подключение к БД
Открой `appsettings.json` и впиши свой пароль PostgreSQL:
\`\`\`json
"DefaultConnection": "Host=localhost;Port=5432;Database=digitalcards;Username=postgres;Password=ТВОЙ_ПАРОЛЬ;Trust Server Certificate=true"
\`\`\`

### 4. Установи зависимости
\`\`\`bash
dotnet restore
\`\`\`

### 5. Установи Entity Framework Tool (если ещё нет)
\`\`\`bash
dotnet tool install --global dotnet-ef
\`\`\`

### 6. Создай базу данных
\`\`\`bash
dotnet ef database update
\`\`\`

### 7. Запусти API
\`\`\`bash
dotnet run
\`\`\`

API будет доступно по адресу: `http://localhost:5147` (порт смотри в выводе терминала)
Swagger: `http://localhost:5147/swagger`

# Digital Business Cards

Веб-приложение для обмена цифровыми визитками.

## Технологии
- React 18
- Vite
- React Router
- Axios

## Установка и запуск

### 1. Установи Node.js
[Скачать Node.js](https://nodejs.org/) (версия 18+)

### 2. Клонируй репозиторий
\`\`\`bash
git clone https://github.com/ТВОЙ_ЛОГИН/digital-business-cards.git
cd digital-business-cards
\`\`\`

### 3. Установи зависимости
\`\`\`bash
npm install
\`\`\`

### 4. Запусти проект
\`\`\`bash
npm run dev
\`\`\`

Открой в браузере: `http://localhost:5173`

##  Важно
Перед запуском фронтенда убедись, что **бэкенд (DigitalCardsAPI) запущен**!
Также проверь, что порт API в `src/services/api.js` совпадает с реальным портом бэкенда.