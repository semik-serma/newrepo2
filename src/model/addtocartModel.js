import mongoose from 'mongoose'


const addtocartschema = new mongoose.Schema({
    addtocart: { type: String }
})

export const addtocartmodels=mongoose.model('addtocart', addtocartschema)