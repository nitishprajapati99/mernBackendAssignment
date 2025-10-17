const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

//Database Connection
const ConnectDB = require('./db/connection');
//Middleware 
app.use(express.json());

//Routes

//Blog Routes
const Blogs_Route = require('./Routes/Blogs_Route');

app.use('/api/v1/blogs', Blogs_Route);

//Users Routes
const Users_Routes = require('./Routes/users_Route');
app.use('/api/v1/users' , Users_Routes);

//server Running 
const PORT = process.env.PORT || 3000;
const StartServer = () => {
    //Connecting to Database
    ConnectDB(process.env.mongodb_URI);
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
}

StartServer();
