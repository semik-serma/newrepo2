import { addtocartmodels } from "../model/addtocartModel.js"
import { errorresponse, successresponse } from "../util/response.js"

export const addtocart=async(req,res)=>{
    try {
        const {addtocart}=req.body
        const addtocartcreate=await addtocartmodels.create({addtocart:addtocart})
        successresponse(res,'successfully at to cart')
    } catch (error) {
        console.log('error at addtocart')
        errorresponse(res,'error at add to cart',error.message)
    }
}

export const displaycart=async(req,res)=>{
    try {
        const {addtocart}=req.body
        const id=req.params.id
        const displaycart=await addtocartmodels.findById(id).countDocuments()
        successresponse(res,'successfully displayed cart')
    } catch (error) {
        errorresponse(res,'error at display cart',error.message)
    }
}