const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err)
        console.error('Ошибка открытия базы данных:', err.message);
    else {
        console.log('Успешное подключение к базе данных SQLite.');
        
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT,
                content TEXT,
                is_published BOOLEAN DEFAULT 0,
                published_at DATETIME
            )
        `;

        db.run(createTableQuery, (err) => {
            if (err)
                console.error('Ошибка создания таблицы articles:', err.message); 
            else
                console.log('Таблица articles успешно создана.');
        });
    }
});

module.exports = db;