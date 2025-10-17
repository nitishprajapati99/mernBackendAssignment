const express = require('express');
const Router = express.Router();

//importing the Controllers
const {SignupController , LoginController} = require('../Controllers/UserController');

//User Signup Route
Router.post('/signup' , SignupController);

//user Login Route
Router.post('/login' , LoginController);

//exporting the Router
module.exports = Router;
