import  argon2, { verify }  from "argon2";

//plantext: asdf
//cyfertext: 23432ihnoihbubkjkmoi

const hashService = {
    hash: async (password) => {
        return argon2.hash(password, {
            type: argon2.argon2i, //default
            timeCost : 4  //จำนวนรอบ default คือ 3

        })
    },
    verify: async(hasPassword,password) => {
        return argon2.verify(hasPassword,password); 
    },
};

export default hashService;