# Установка зависимостей

1. Запуск сервера разработки
```bash
npm install
```

2. Открыть в браузере
```bash
npm run dev
```
3. Перейдите по адресу: 
```http://localhost:5173/```

# Структура проекта

```
emotion-dashboard/
├── src/
│   ├── pages/
│   │   ├── Statistics.tsx   # Страница статистики
│   │   ├── Stream.tsx        # Страница трансляции
│   │   ├── Training.tsx      # Страница обучения
│   │   └── Settings.tsx      # Страница настроек
│   ├── App.tsx               # Главный компонент с навигацией
│   ├── main.tsx              # Точка входа
│   └── index.css             # Глобальные стили
├── index.html
├── package.json
└── README.md
```