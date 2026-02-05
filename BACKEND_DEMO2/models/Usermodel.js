// usermodel.js
// import Schema and model from mongoose to define schema and create model
import { Schema, model } from "mongoose"
// create user schema with username, password, and age fields
const userSchema = new Schema(
    {
        // username field configuration
        username: {
            type: String, // data type is string
            required: [true, "Username is required"], // username must be provided
            minLength: [4, "min length should be 4"], // minimum length of username is 4 characters
            maxLength: [6, "max length is exceeded"] // maximum length of username is 6 characters
        },
        // password field configuration
        password: {
            type: String, // data type is string
            required: [true, "password is required"] // password must be provided
        },
        // age field configuration
        age: {
            type: Number, // data type is number
            required: [true, "Age is required"], // age must be provided
            min: [18, "Age should be above 18"], // minimum allowed age is 18
            max: [25, "Age should be below 25"] // maximum allowed age is 25
        }
    },
    {
        strict: "throw", // throws error if extra fields are passed in request
        timestamps: true // automatically adds createdAt and updatedAt fields
    }
)
// create user model using the defined schema
export const UserModel = model("user", userSchema) 
// "user" is the singular model name
// mongoose automatically converts it to "users" collection in MongoDB
// always use singular model names and let mongoose pluralize them
