const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const Controller = require('../controllers/index');

router.get('/', (req, res) => res.redirect('/movies'));
console.log("Kiểm tra controller", Controller);

router.get('/movies', Controller.getAll);
router.get('/movies/add', Controller.addForm);
router.post('/movies/add', upload, Controller.post);
router.get('/movies/edit/:id', Controller.getOne);
router.post('/movies/edit/:id', upload, Controller.put);
router.post('/movies/delete/:id', Controller.delete);

module.exports = router;