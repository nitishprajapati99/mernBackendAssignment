const express = require('express');
const { Route } = require('react-router-dom');
const Router = express.Router();
const { Blog_getter , Blog_Creator , Blog_Updator , Blog_Deleted} = require('../Controllers/Blog_controller');
const verifyToken = require('../middleware/token');

// Blog Routes
// Get All Blogs
Router.get('/',verifyToken , Blog_getter);
// Create Blog
Router.post('/',verifyToken, Blog_Creator);
// Update Blog
Router.put('/:id', verifyToken,Blog_Updator);
// Delete Blog
Router.delete('/:id', verifyToken , Blog_Deleted);



// Exporting the Router
module.exports = Router;
