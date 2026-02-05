// userapi.js
// import express module to create router
import exp from 'express'
// import User mongoose model
import { UserModel } from '../models/Usermodel.js'
// import bcrypt functions for password hashing and comparison
import { hash, compare } from 'bcryptjs' 
// hash → used to encrypt password
// compare → used to compare plain password with hashed password
// import jsonwebtoken for token generation
import jwt from 'jsonwebtoken' // default export
// import custom middleware to verify JWT token
import { verifyToken } from '../middlewares/verifytoken.js'
// create a mini Express app (Router) for user-related APIs
export const userApp = exp.Router()
// ================= USER API ROUTES =================
// create user (register)
userApp.post('/users', async (req, res) => {
    // get new user data from request body
    let newUser = req.body
    // hash the user password with salt rounds = 12
    let hashedpassword = await hash(newUser.password, 12)
    // replace plain password with hashed password
    newUser.password = hashedpassword
    // create a new user document using mongoose model
    let newUserDoc = new UserModel(newUser)
    // save the user document into database
    await newUserDoc.save()
    // send success response
    res.status(201).json({ message: "user created",payload:newUser })
})
// read all users
userApp.get('/users', async (req, res) => {
    // fetch all users from database
    let usersList = await UserModel.find()
    // send users list as response
    res.status(200).json({ message: "users", payload: usersList })
})
// read user by objectId (MongoDB generates unique objectId)
userApp.get("/users/:id", async (req, res) => {
    // get objectId from URL parameters
    // NOTE: should be req.params.id (typo present below)
    let objId = req.params.id
    // find user in database by objectId
    let userObj = await UserModel.findById(objId)
    // send response with user data
    res.status(200).json({ message: "user", payload: userObj })
})
// update user by objectId
userApp.put("/users/:id", async (req, res) => {
    // get objectId from URL parameters
    let objId = req.params.id
    // get modified user data from request body
    let modifiedUser = req.body
    // update user in database and return updated document
    let latestUser = await UserModel.findByIdAndUpdate(
        objId,
        { $set: { ...modifiedUser } }, // update fields
        { new: true, runValidators: true } 
        // new:true → returns updated document
        // runValidators:true → validates data after update
    )
    // send response with updated user
    res.status(200).json({ message: "User Modified", payload: latestUser })
})
// user authentication (login) route
userApp.post('/auth', async (req, res) => {
    // read user credentials from request body
    let userCred = req.body
    // find user in database by username
    let userOfDB = await UserModel.findOne({ username: userCred.username })
    // if user not found, send error response
    if (userOfDB === null) {
        return res.status(404).json({ message: "invalid username" })
    }
    // compare entered password with stored hashed password
    let status = await compare(userCred.password, userOfDB.password)
    // if password mismatch, send error response
    if (status === false) {
        return res.status(404).json({ message: "invalid password" })
    }
    // create signed JWT token with username payload
    let signedToken = jwt.sign(
        { username: userCred.username }, // payload
        'secret',                         // secret key
        { expiresIn: 30 }                 // token expiry time
    )
    // store token in HTTP-only cookie
    // cookie acts as authentication middleware
    res.cookie(
        'token',
        signedToken,
        {
            httpOnly: true, // prevents JS access to cookie
            secure: false,   // cookie sent only over HTTPS
            sameSite: "lax" // CSRF protection level
        }
    )

    // send success response
    res.status(200).json({ message: "login successful" })
})
// delete user by objectId
userApp.delete("/users/:id", async (req, res) => {
    // get objectId from URL parameters
    let objId = req.params.id

    // delete user from database by id
    let deletedUser = await UserModel.findByIdAndDelete(objId)

    // send response with deleted user data
    res.status(200).json({ message: "User Deleted", payload: deletedUser })
})
// test route (protected route)
userApp.get('/test',verifyToken, (req, res) => {
    // this route is accessible only if token is valid
    res.status(200).json({ message: "User API is working(protected route)" });
})
