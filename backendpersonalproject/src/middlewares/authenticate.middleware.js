import createHttpError from 'http-errors'
import jwt from 'jsonwebtoken'
import { getUserBy } from '../services/user.service.js'

export default async (req, res, next) => {
  try{
    const authorization = req.headers.authorization

    if(!authorization || !authorization.startsWith('Bearer ')) {
    return next(createHttpError(401,'Unauthorized 1 - Header Missing'))
}
    const token = authorization.split(' ')[1].trim()
    console.log("Extracted Token:", token);

    if(!token) { 
      return next(createHttpError(401,'Unauthorized 2 - Token Missing')) 
    }

    // verify token
    const payload = jwt.verify(token, process.env.JWT_SECRET)

    // เอา payload.id ไปหา user
    const foundUser = await getUserBy({ id : payload.id})

    if(!foundUser) {
      return next(createHttpError(401, 'Unauthorized 3 - User Not Found'))
}

// สร้าง userData ที่ไม่มี key : password, createdAt, updatedAt
const {password, createdAt, updatedAt, ...userData} = foundUser
req.user = userData

next()

} catch(error) {
   if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
             return next(createHttpError(401, 'Unauthorized 4 - Invalid or Expired Token'))
        }
        next(error)
}
}
