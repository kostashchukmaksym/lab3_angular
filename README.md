# Лабораторна робота №3. Angular

SPA «Каталог товарів»: standalone-компоненти, signals, Reactive Forms, маршрутизація, HttpClient + інтерцептор, @defer, unit-тести.

## Запуск

Потрібні Node.js LTS та npm.

    npm install
    npm run api
    npm start

Другу команду виконувати в окремому терміналі: `npm run api` запускає json-server на http://localhost:3000, `npm start` запускає застосунок на http://localhost:4200.

## Тести

    npm test

## Структура

    src/app/
      core/                сервіс, модель, інтерцептор
      features/home/       головна сторінка
      features/products/   список, деталі, форма, статистика
      app.routes.ts
      app.config.ts
