import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'ILOVEMooDeng'; 
const EXPIRE_TIME = '15d'

console.log("secretKey",SECRET)

const jwtSecretKey = {
    signToken: async (payload) => {
        return jwt.sign(payload, SECRET, {expiresIn: EXPIRE_TIME})
    },
    verifyToken : async (token) => {
    // console.log('token', token)
       return jwt.verify(token, SECRET);
        }
    }
        

export default jwtSecretKey
