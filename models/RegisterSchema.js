const mongoose = require('mongoose')

const Register = mongoose.Schema({
    id:{type:Number, unique:true,required:true},
    name:{type:String, required:true},
    email: {type:String, required: true, unique: true},
    password :{type:String, required: true}
})

const RegisterModel = mongoose.model('RegisterCollection',Register)

module.exports = RegisterModel