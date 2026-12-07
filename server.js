import express from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'a first joke',
            content: 'this is a first joke'
        },
        {
            id: 2,
            title: 'a second joke',
            content: 'this is a second joke'
        },
        {
            id: 3,
            title: 'a third joke',
            content: 'this is a third joke'
        },  
        {
            id: 4,
            title: 'a fourth joke',
            content: 'this is a fourth joke'
        },
        {
            id: 5,
            title: 'a fifth joke',
            content: 'this is a fifth joke'
        }
    ];
    res.send(jokes);
});

app.listen(port, () => { 
    console.log(`Server running at http://localhost:${port}`);
});