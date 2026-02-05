// server.js
// import express module to create HTTP server
import exp from 'express'
// import user API routes
import { userApp } from './APIs/UserApi.js'
// import product API routes
import { prodApp } from './APIs/ProductApi.js'
// import connect method from mongoose to connect MongoDB
import { connect } from 'mongoose'
// import cookie-parser middleware to handle cookies
import cookieParser from 'cookie-parser'
// create an Express application instance
const app = exp()
// middleware to parse cookies from incoming requests
app.use(cookieParser())
// define port number for the server
const port = 4000
// async function to connect to MongoDB and start server
async function connectDB() {
    try {
        // connect to MongoDB database
        await connect('mongodb://localhost:27017/anuragdb2')
        // log success message after successful DB connection
        console.log("DB connection success")
        // start the HTTP server only after DB is connected
        app.listen(port, () =>
            console.log("server listening on port 4000....")
        )
    } catch (err) {
        // log error message if DB connection fails
        console.log("DB connection unsuccess:", err)
    }
}
// call the function to connect to database
connectDB()
// middleware to parse incoming JSON request bodies
app.use(exp.json())
// user-related routes under /user-api path
app.use('/user-api', userApp)
//  product-related routes under /product-api path
app.use('/product-api', prodApp)
// default error handling middleware
function errorHandler(err, req, res, next) {
    // send error details to client in JSON format
    res.json({
        message: "error",
        reason: err.message
    })
}
// register error handling middleware with Express
app.use(errorHandler)
