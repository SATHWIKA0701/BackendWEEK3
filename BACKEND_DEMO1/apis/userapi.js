// import express module
import exp from 'express'
// create a mini Express app (Router) for user-related routes
export const userApp = exp.Router()
// in-memory array to store users data
let users = []
// handle GET request to fetch all users
userApp.get('/users', (req, res) => {
    // send response to client with all users
    res.status(200).json({ message: 'All Users', payload: users })
    // console.log(users)
})
// handle POST request to create a new user
userApp.post('/user', (req, res) => {
    // read new user data from request body
    let newUser = req.body
    // add new user to users array
    users.push(newUser)
    // send success response with created user data
    res.status(201).json({ message: "User created", payload: newUser })
    // console.log('new user', newUser)
})
// handle PUT request to update an existing user
userApp.put('/user', (req, res) => {
    // read modified user data from request body
    let modifyUser = req.body
    // find index of user to be updated using user id
    let index = users.findIndex(ele => ele.id === modifyUser.id)
    // if user not found, send error response
    if (index === -1) {
        return res.status(404).json({ message: "User Not Found" })
    }
    // update user details at found index
    users[index] = modifyUser
    // send success response after updating user
    res.status(202).json({
        message: "User Modified",
        payload: modifyUser
    })
})
// handle GET request to fetch a single user by id
userApp.get('/users/:id', (req, res) => {
    // read user id from URL parameters and convert to number
    let userId = Number(req.params.id)
    // find user object matching the given id
    let user = users.find(userObj => userObj.id === userId)
    // if user not found, send error response
    if (!user) {
        return res.status(404).json({ message: "User Not Found" })
    }
    // send success response with user data
    res.status(200).json({
        message: "User Found",
        payload: user
    })
})
// handle DELETE request to remove a user by id
userApp.delete('/user/:id', (req, res) => {
    // read user id from URL parameters and convert to number
    let userId = Number(req.params.id)
    // find index of user to be deleted
    let index = users.findIndex(user => user.id === userId)
    // if user not found, send error response
    if (index === -1) {
        return res.status(404).json({ message: "User Not Found" })
    }
    // remove user from users array
    users.splice(index, 1)
    // send success response after deletion
    res.status(200).json({
        message: "User Deleted Successfully"
    })
})
