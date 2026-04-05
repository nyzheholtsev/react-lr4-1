const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.set('json spaces', 2);

const events = [
    { id: 1, title: "Концерт рок-гурту", date: "2026-05-15", description: "Виступ відомого гурту просто неба" },
    { id: 2, title: "Виставка мистецтва", date: "2026-04-20", description: "Сучасне українське мистецтво" },
    { id: 3, title: "ІТ Конференція", date: "2026-06-10", description: "Зустріч розробників та стартапів" },
    { id: 4, title: "Майстер-клас з кулінарії", date: "2026-05-01", description: "Вчимося готувати борщ" },
    { id: 5, title: "Благодійний ярмарок", date: "2026-04-25", description: "Збір коштів для притулку" }
];

app.use((req, res, next) => {
    console.log(`Час запиту: ${new Date().toLocaleString('uk-UA')}`);
    next();
});

app.get('/events', (req, res) => {
    let { page = 1, limit = 10, sort, order = 'asc' } = req.query;

    page = Number(page);
    limit = Number(limit);

    if (isNaN(page) || page < 1) {
        return res.status(400).json({ error: "Параметр 'page' повинен бути числом, не меншим за 1" });
    }

    if (isNaN(limit) || limit < 1) {
        return res.status(400).json({ error: "Параметр 'limit' повинен бути числом, не меншим за 1" });
    }

    let results = [...events];

    if (sort === 'date' || sort === 'title') {
        results.sort((a, b) => {
            if (a[sort] < b[sort]) return order === 'desc' ? 1 : -1;
            if (a[sort] > b[sort]) return order === 'desc' ? -1 : 1;
            return 0;
        });
    }

    const totalItems = results.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedEvents = results.slice(startIndex, endIndex);

    res.json({
        data: paginatedEvents,
        meta: {
            totalItems,
            totalPages,
            currentPage: page,
            limit
        }
    });
});

app.listen(port, () => {
    console.log(`Сервер запущено на порту ${port}`);
});