import jwt from 'jsonwebtoken';
export function verifyToken(req,res,next){
    // token verification logic

    // 1. get token from req headers
    // req.cookies contain the token
    let signedToken=req.cookies.token;
    if(!signedToken){
        return res.status(401).json({message:"please login first"})
    }

    // 2. verify the token(decode)
    let decodedToken=jwt.verify(signedToken,'secret')
    console.log(decodedToken)

    // 3. if token is valid allow user to access protected route
    next()
}