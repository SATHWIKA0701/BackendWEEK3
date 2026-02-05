// create HTTP server using Express framework
// import express module
import exp from 'express'
// import user API routes module
import { userApp } from './apis/userapi.js'
// import product API routes module
import { productApp } from './apis/productapi.js'
// create an Express application (server instance)
const app = exp()
// assign port number and start the HTTP server
app.listen(3000, () => console.log('HTTP server listening in port 3000...'))
// enable JSON body parsing middleware for incoming requests
app.use(exp.json())
// route all user-related requests to userApp
app.use('/user-api', userApp)
// route all product-related requests to productApp
app.use('/product-api', productApp)
