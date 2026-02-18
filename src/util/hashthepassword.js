import bcrypt from 'bcrypt'

export const hashthepassword=async(monkey)=>{
    return await bcrypt.hash(monkey,10)
}