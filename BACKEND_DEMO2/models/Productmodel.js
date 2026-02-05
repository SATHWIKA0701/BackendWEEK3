// productmodel.js
// import Schema and model from mongoose to define schema and create model
import { Schema, model } from "mongoose"
// create product schema with productid, productName, and price fields
const productSchema = new Schema(
    {
        // product id field configuration
        productid: {
            type: Number, // data type is number
            required: [true, "productID is required"] // product id must be provided
        },
        // product name field configuration
        productName: {
            type: String, // data type is string
            required: [true, "Productname is required"], // product name must be provided
            minLength: [4, "min length should be 4"], // minimum length of product name is 4 characters
            maxLength: [6, "max length is exceeded"] // maximum length of product name is 6 characters
        },
        // price field configuration
        price: {
            type: Number, // data type is number
            required: [true, "price is required"] // price must be provided
        }
    },
    {
        strict: "throw", // throws error if extra fields are passed in request
        timestamps: true // automatically adds createdAt and updatedAt fields
    }
)
// create product model using the defined schema
export const ProductModel = model("product", productSchema)
// "product" is the singular model name
// mongoose automatically converts it to "products" collection in MongoDB
