// productapi.js
// import express module to create router
import exp from 'express'
// import Product mongoose model
import { ProductModel } from '../models/Productmodel.js'
// create a mini Express app (Router) for product-related APIs
export const prodApp = exp.Router()
// ================= PRODUCT API ROUTES =================
// create product
prodApp.post('/products', async (req, res) => {
    // get new product data from request body
    let newProd = req.body
    // create a new product document using mongoose model
    let newProdDoc = new ProductModel(newProd)
    // save the product document into database
    await newProdDoc.save()
    // send success response
    res.status(201).json({ message: "product is created",payload:newProd })
})
// read all products
prodApp.get('/products', async (req, res) => {
    // fetch all products from database
    let productsList = await ProductModel.find()
    // send products list as response
    res.status(200).json({
        message: "products",
        payload: productsList
    })
})
// read product by objectId
prodApp.get("/products/:id", async (req, res) => {
    // get product objectId from URL parameters
    let objId = req.params.id
    // find the product in database using objectId
    let prodObj = await ProductModel.findById(objId)
    // send response with product data
    res.status(200).json({
        message: "product",
        payload: prodObj
    })
})
// update product by objectId
prodApp.put("/products/:id", async (req, res) => {
    // get product objectId from URL parameters
    let prodId = req.params.id
    // get modified product data from request body
    let modifiedProd = req.body
    // update product in database and return updated document
    let latestProd = await ProductModel.findByIdAndUpdate(
        prodId,
        { $set: { ...modifiedProd } }, // update fields
        { new: true }                  // return updated document
    )
    // send response with updated product data
    res.status(200).json({
        message: "Product Modified",
        payload: latestProd
    })
})
