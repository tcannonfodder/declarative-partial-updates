import ejs from 'ejs';
import express from 'express';
import multer from 'multer';

const app = express();
const port = 3000;

app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
const multipartEncoding = multer().none()

const isStreamedResponse = function(req) {
  const format = req.accepts(["application/vnd.streamed-response+html", "html"])
  console.debug(format)
  return format == "application/vnd.streamed-response+html"
}

app.get('/', (req, res) => {
  res.render('index')
});

app.post(`/fetch-loaded-multi`, multipartEncoding, (req, res) => {
  res.render('fetch-loaded-multi', {name: req.body.name})
})

app.post('/fetch-loaded-single', multipartEncoding, (req, res) => {
  console.debug(req.body)
  if (isStreamedResponse(req)) {
    res.render('fetch-loaded-single', {name: req.body.name})
  } else {
    res.render("fallback", {name: req.body.name})
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});