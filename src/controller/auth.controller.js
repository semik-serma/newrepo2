import { User } from "../model/auth.models.js";
import { hashthepassword } from "../util/hashthepassword.js";
import { errorresponse, successresponse } from "../util/response.js";

export const register=async(req,res)=>{
try {
    const {firstname,lastname,username,email,password}=req.body
    if(!firstname){
        return errorresponse(res,'firstname is required')

    }
    if(!lastname){
        return errorresponse(res,'lastname is required')
    }
    if(!username){
        return errorresponse(res,'username is required')
    }
    if(!email){
        return errorresponse(res,'email is required')
    }
    const userexist=await User.findOne({ email })
    if(userexist){
        return errorresponse(res,'email already exists')
    }
    if(!password){
        return errorresponse(res,'password is required')
    }
    const hash=await hashthepassword(password)
    const usercreate=await User.create({firstname:firstname,lastname:lastname,username:username,email:email,password:hash})
    successresponse(res,'successfully created user')
} catch (error) {
    console.log('error at register')
    errorresponse(res,'somthing went wrong pls try again laterr',400,error.message)
}
}