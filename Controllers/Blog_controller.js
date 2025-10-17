// Sample data for blogs
// const Blog = [
//     {
//         id: 1,
//         title: "First Blog",
//     discription: "This is the description of the first blog that you have seen on the screen."
//     }
// ]
const Blog = require('../models/BlogSchema');

//Blogs CRUD Operations
//Blog getter function
const Blog_getter = async (req, res) => {
    res.json({blogs: await Blog.find(), message: "All Blogs fetched successfully"});
}
//Blog Creator function
const Blog_Creator = async (req, res) => {
    try {
        const { title, description } = req.body;

        const newBlog = new Blog({ title, description });
        await newBlog.save();
        res.status(201).json({ message: "Blog Created Successfully" });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}
//Blog Updator function
const Blog_Updator = async (req, res) => {
    const { id } = req.params;
    
   const Blogs = await Blog.findOne({_id : id});
   if(!Blogs){
    return res.status(404).json({ message:"Blog not found"});
   }  
   const { title , description } = req.body;
   //to update Blog title and description
 title? Blogs.title = title : blogs.title = Blogs.title;
 description ? Blogs.description  = description : Blogs.description = Blogs.description;
   
 await Blogs.save();
 
    res.json({ message: "Blog Updated Successfully" ,Updated: Blogs});
}
//Delete Blog function
const Blog_Deleted = async (req, res) => {
    const { id } = req.params;
   const Blogs = await Blog.findOne({_id : id});
   if(!Blogs){
    return res.status(404).json({ message:"Blog not found"});
   }  
   await Blog.deleteOne(Blogs);
    res.json({ message: "Blog Deleted Successfully" });
}

// Exporting the function
module.exports = { Blog_getter, Blog_Creator, Blog_Updator, Blog_Deleted };