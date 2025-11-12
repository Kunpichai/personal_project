import * as jose from 'jose'

const secretKey = Buffer.from(process.env.JWT_SECRET_TOKEN, 'base64')

console.log("secretKey", secretKey)

const jwtSecretKey = {
    encryptToke: async (payload) => {
        return new jose.EncryptJWT({...payload})
         .setIssuer("") //คนสร้าง
         .setAudience("") //คนรับ
         .setProtectedHeader({alg : "dir",enc:"A2566CM"})
         .setIssuedAt()
         .setExpirationTime("id")
         .encrypt(secretKey)

    },
    decryptToke : async (token) => {

        //
        const result = await jose.jwtDecrypt(token, secretKey,{
            issuer : "bbbbb",
            audience: "aaaaaa"
        })
        const {
            payload: {iss, and, sub, ...data},
        } = result

    }
        
}

export default jwtSecretKey
