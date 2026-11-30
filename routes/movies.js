//this is routes movies
let express = require('express');
let router = express.Router();
let Movie = require('../models/movies');

// get all movies
router.get('/', async (req, res, next) => {
  try {
    let movies = await Movie.find();
    res.render('movies/list', { title: 'Movies', MovieList: movies });
  } catch (err) {
    console.log(err);
    next(err);
  }
});

router.get('/add', (req, res) => {
  res.render('movies/add', { title: 'Add Movie' });
});

// save new movies
router.post('/add', async (req, res, next) => {
  try {
    let newMovie = {
      title: req.body.title,
      genre: req.body.genre,
      releaseYear: req.body.releaseYear,
      status: req.body.status
    };
    await Movie.create(newMovie);
    res.redirect('/movies');
  } catch (err) {
    console.log(err);
    next(err);
  }
});

router.get('/edit/:id', async (req, res, next) => {
  try {
    let id = req.params.id;
    const movieToEdit = await Movie.findById(id);
    res.render('movies/edit', { title: 'Edit Movie', movie: movieToEdit });
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// update movies
router.post('/edit/:id', async (req, res, next) => {
  try {
    let id = req.params.id;
    let updatedMovie = {
      title: req.body.title,
      genre: req.body.genre,
      releaseYear: req.body.releaseYear,
      status: req.body.status
    };
    await Movie.findByIdAndUpdate(id, updatedMovie);
    res.redirect('/movies');
  } catch (err) {
    console.log(err);
    next(err);
  }
});

router.get('/delete/:id', async (req, res, next) => {
  try {
    let id = req.params.id;
    await Movie.deleteOne({ _id: id });
    res.redirect('/movies');
  } catch (err) {
    console.log(err);
    next(err);
  }
});

module.exports = router;
