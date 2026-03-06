// ============================================
// БЭКЕНД ДЛЯ MOS.HUB
// Полностью готовый код
// ============================================

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ПОРТ: используем то что даст Mos.Hub или 5000 локально
const PORT = process.env.PORT || 5000;

// ========== НАСТРОЙКА CORS (важно для Mos.Hub) ==========
// Список разрешенных адресов
const allowedOrigins = [
  'http://localhost:5173',  // Vite (локальный)
  'http://localhost:5000',  // бэкенд (локальный)
  'http://127.0.0.1:5173',  // альтернативный локальный
  'http://127.0.0.1:5000',  // альтернативный локальный
  // СЮДА ДОБАВИШЬ АДРЕС ФРОНТЕНДА ПОСЛЕ ДЕПЛОЯ
  // Например: 'https://myapp-frontend.mos.hub'
];

// Настройка CORS
app.use(cors({
  origin: function(origin, callback) {
    // Разрешаем запросы без origin (например, с мобильных приложений)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      console.log('❌ Заблокирован запрос с адреса:', origin);
      const msg = 'CORS policy: Этот адрес не разрешен';
      return callback(new Error(msg), false);
    }
    
    console.log('✅ Разрешен запрос с адреса:', origin);
    return callback(null, true);
  },
  credentials: true,  // разрешаем куки и авторизацию
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // разрешенные методы
  allowedHeaders: ['Content-Type', 'Authorization'] // разрешенные заголовки
}));

// Middleware для обработки JSON
app.use(express.json());

// Логирование всех запросов (для отладки)
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// ========== МАРШРУТЫ (API) ==========

// Главная страница (проверка что сервер работает)
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Сервер работает!',
    status: 'ok',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// Проверка здоровья сервера
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    port: PORT,
    environment: process.env.NODE_ENV || 'development',
    cors_allowed_origins: allowedOrigins,
    uptime: process.uptime()
  });
});

// Пример API маршрута
app.get('/api/data', (req, res) => {
  res.json({
    message: 'Это тестовые данные с бэкенда',
    data: [1, 2, 3, 4, 5],
    timestamp: new Date().toISOString()
  });
});

// POST запрос (пример)
app.post('/api/data', (req, res) => {
  const receivedData = req.body;
  console.log('Получены данные:', receivedData);
  
  res.json({
    message: 'Данные получены!',
    received: receivedData,
    timestamp: new Date().toISOString()
  });
});

// ========== ЗАПУСК СЕРВЕРА ==========
app.listen(PORT, () => {
  console.log('\n=================================');
  console.log('🚀 СЕРВЕР ЗАПУЩЕН!');
  console.log('=================================');
  console.log(`📡 Адрес: http://localhost:${PORT}`);
  console.log(`🌍 Режим: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔧 Порт: ${PORT}`);
  console.log('✅ Разрешенные CORS адреса:');
  allowedOrigins.forEach(origin => console.log(`   - ${origin}`));
  console.log('=================================\n');
});

// Обработка ошибок
process.on('uncaughtException', (err) => {
  console.error('❌ Непойманная ошибка:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('❌ Необработанный промис:', err);
});