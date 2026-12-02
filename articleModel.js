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

module.exports = {
    createArticle,
    getArticles
};