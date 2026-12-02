const db = require('./database');

function createArticle(title, content, callback) {
    const query = `INSERT INTO articles (title, content) VALUES (?, ?)`;

    db.run(query, [title, content], function(err) {
        if (err)
            return callback(err);

        const newArticle = {
            id: this.lastID,
            title,
            content,
            is_published: 0,
            published_at: null
        };
        callback(null, newArticle);
    });
}

function getArticles(publishedOnly, callback) {
    let query = `SELECT * FROM articles`;

    if (publishedOnly === true)
        query += ` WHERE is_published = 1`

    query += ` ORDER BY published_at DESC, id DESC`;

    db.all(query, [], (err, rows) => {
        if (err)
            return callback(err);
        callback(null, rows);
    });
}

function publishArticle(id, callback) {
    db.get(`SELECT title FROM articles WHERE id = ?`, [id], (err, row) => {
        if (err)
            return callback(err);
        if (!row)
            return callback(new Error('Статья не найдена.'));
        if (!row.title || row.title.trim() === '') {
            const error = new Error('Нельзя опубликовать статью без названия.');
            error.code = 'ОТСУТСТВУЕТ_НАЗВАНИЕ';
            return callback(error);
        }

        const query = `UPDATE articles SET is_published = 1, published_at = CURRENT_TIMESTAMP WHERE id = ?`;

        db.run(query, [id], function(err) {
            if (err)
                return callback(err);
            callback(null, {
                message: "Статья успешно опубликована.",
                id
            });
        });
    });
}

function deleteArticle(id, callback) {
    const query = `DELETE FROM articles WHERE id = ?`;

    db.run(query, [id], function(err) {
        if (err)
            return callback(err);
        if (this.changes === 0)
            return callback(new Error('Статья не найдена.'));
        callback(null, {
            message: 'Статья успешно удалена.',
            id
        });
    });
}

module.exports = {
    createArticle,
    getArticles,
    publishArticle,
    deleteArticle
};