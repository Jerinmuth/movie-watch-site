var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var moviesRouter = require('./routes/movies');


var app = express();
// database connection
let mongoose = require('mongoose');   // a library that talks to MongoDB
let DB = require('./config/db');      // secret address from config/db.js

mongoose.connect(DB.URI);             // to connect
let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', () => console.log('Connected to MongoDB'));



// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/movies', moviesRouter);

// catches 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// the error handler
app.use(function(err, req, res, next) {
  // thus set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // the render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
