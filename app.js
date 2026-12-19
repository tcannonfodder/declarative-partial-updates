import ejs from 'ejs';
import express from 'express';
import multer from 'multer';

const app = express();
const port = 3000;

app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

app.get('/', (req, res) => {
  res.render('index')
});

app.post('/fetch-loaded', multer().none(), (req, res) => {
  console.debug(req.body)
  res.render('fetch-loaded', {name: req.body.name})
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});