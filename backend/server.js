const http = require('http');

const citiesDatabase = {
    'москва': { name: 'Москва', temp: 21, description: 'Солнечно, без осадков' },
    'moscow': { name: 'moscow', temp: 21, description: 'Солнечно, без осадков' },
    'санкт-петербург': { name: 'Санкт-Петербург', temp: 14, description: 'Небольшой дождь' },
    'питер': { name: 'Санкт-Петербург', temp: 14, description: 'Небольшой дождь' },
    'лондон': { name: 'Лондон', temp: 16, description: 'Знаменитый туман' },
    'london': { name: 'london', temp: 16, description: 'Знаменитый туман' }
};

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const urlParams = new URL(req.url, `http://${req.headers.host}`);
    const city = urlParams.searchParams.get('city');

    if (!city) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Город не указан' }));
        return;
    }

    const lowercaseCity = city.toLowerCase().trim();

    if (lowercaseCity in citiesDatabase) {
        res.writeHead(200);
        res.end(JSON.stringify(citiesDatabase[lowercaseCity]));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: `Город "${city}" не найден в нашей базе данных` }));
    }
});

server.listen(3000, () => {
    console.log('Бэкенд успешно перезапущен на http://localhost:3000');
});
