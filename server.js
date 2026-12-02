const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');
const articleModel = require('./articleModel');

app.use(express.json());
app.use(express.static(publicDir, { index: false }));

app.get('/', (req, res) => {
    res.sendFile('index.html', { root: publicDir });
});

app.get('/about', (req, res) => {
    res.sendFile('about.html', { root: publicDir });
});

app.get('/api/status', (req, res) => {
    res.json({
        status: 'ok',
        project: 'Book catalog',
        author: 'Nikita Terebinov',
        timestamp: new Date().toISOString()
    });
});

app.get('/hello/:name', (req, res) => {
    res.send(`Привет, ${req.params.name}!`);
});

const books = [
    { title: 'Война и мир', author: 'Tolstoy', year: 1869 },
    { title: 'Анна Каренина', author: 'Tolstoy', year: 1877 },
    { title: 'Преступление и наказание', author: 'Dostoevsky', year: 1866 },
    { title: 'Идиот', author: 'Dostoevsky', year: 1869 },
    { title: 'Мастер и Маргарита', author: 'Bulgakov', year: 1967 },
    { title: 'Собачье сердце', author: 'Bulgakov', year: 1925 }
];

app.get('/api/books', (req, res) => {
    const { author, year } = req.query;
    let result = books;

    if (author !== undefined) {
        const authorLower = String(author).toLowerCase();
        result = result.filter(book => book.author.toLowerCase() === authorLower);
    }

    if (year !== undefined) {
        const yearNum = Number(year);
        if (Number.isNaN(yearNum))
            return res.json([]);
        result = result.filter(book => book.year === yearNum);
    }

    res.json(result);
});

app.get('/api/articles', (req, res) => {
    const publishedOnly = req.query.published === 'true';
    articleModel.getArticles(publishedOnly, (err, articles) => {
        if (err) {
            console.error('Ошибка при получении статей:', err);
            return res.status(500).json({ error: 'Ошибка сервера при получении статей.' });
        }

        res.json(articles);
    });    
});

app.post('/api/articles', (req, res) => {
    const { title, content } = req.body;
    if (typeof title !== 'string' || typeof content !== 'string' || !title.trim() || !content.trim()) {
        return res.status(400).json({ error: 'Название (title) и содержание (content) статьи обязательны.' });
    }

    articleModel.createArticle({ title, content }, (err, article) => {
        if (err) {
            console.error('Ошибка при создании статьи:', err);
            return res.status(500).json({ error: 'Ошибка сервера при создании статьи.' });
        }

        res.status(201).json(article);
    });
});

app.put('/api/articles/:id/publish', (req, res) => {
    const articleId = req.params.id;
    articleModel.publishArticle(articleId, (err, result) => {
        if (err) {
            if (err.code === 'ОТСУТСТВУЕТ_НАЗВАНИЕ')
                return res.status(400).json({ error: err.message });
            if (err.message === 'Статья не найдена.')
                return res.status(404).json({ error: err.message });
            return res.status(500).json({ error: 'Ошибка при публикации.' });
        }

        res.json(result);
    });
});

app.delete('/api/articles/:id', (req, res) => {
    const articleId = req.params.id;
    articleModel.deleteArticle(articleId, (err, result) => {
        if (err) {
            if (err.message === 'Статья не найдена.')
                return res.status(404).json({ error: err.message });
            return res.status(500).json({ error: 'Ошибка при удалении.' });
        }

        res.json(result);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running: http://localhost:${PORT}`);
});
