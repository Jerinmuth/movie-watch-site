//this is the movie js under model
let mongoose = require('mongoose');

// Schema matching the movie fields in MongoDB
let movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  releaseYear: Number,
  status: String
}, {
  collection: 'movies' // Connect directly to the existing atlas collection
});

// exports the ovie model for use in routes
module.exports = mongoose.model('Movie', movieSchema);
