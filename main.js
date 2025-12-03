require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');


const main = express();
const port = process.env.PORT

main.use(express.json());
main.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.MONGODB)
.then(()=> console.log("MongoDb connect Successful"))
.catch(err => console.log("Error in connect",err))

const registerSchema = mongoose.Schema({
    id:{type:Number, unique:true},
    name:{type:String, required: [true, "Name is required"]},
    email: {type:String, required: [true, "Email is required"], unique: true},
    password :{type:String, required: [true, "Password is required"]}
})

const Register = mongoose.model('Registrations', registerSchema)

main.post('/registercollection', async(req , res) =>
{
    try{
        const {name, email, password} = req.body

        if(!name || !email || !password)
            return res.send({success:false, message:"All fields are required"})

        const User = await Register.findOne({email:email})

        if(User)
        {
            return res.send({success:false, message:"Sorry, This email is already registered"})
        }


        const lastUser = await Register.findOne({}).sort({id:-1})
        const lastId = lastUser && !isNaN(lastUser.id) ? Number(lastUser.id) + 1 : 1;

        const newUser = new Register({
            id:lastId,
            name:name,
            email:email,
            password: password
        })

        const saveUser = await newUser.save()

        if(!saveUser)
           {
            return res.send({success:false, message:"Not Saved"})
           }
            return res.send({success: true, message: "Registered Successfully"})
    }
    catch(err)
    {
        console.log("Error in Register", err)
    }
})





main.get('/get-user',async(req, res) =>
{
    try
    {
    const Alluser = await Register.find()

    if(!Alluser || Alluser.length === 0)
        {
            return res.send({success:false, message:"User Not found"})
        }
        return res.send({success:true, message:"Data Fetched", users:Alluser})
    }
    catch(err)
    {
        console.log("Error in fetch:",err)
    }
})


main.get('/get-user/:id',async(req, res) =>
{
    try
    {
        const id = Number(req.params.id)

        if(!id)
            return res.status({success:false, message:"Id Not Found"})

        const Alluser = await Register.findOne({id:id})    

        if(!Alluser || Alluser.length === 0)
        {
            return res.send({success:false, message:"User Not Found"})
        }
            return res.send({success:true, message:"Data Fetched", users:Alluser})
    }
    catch(err)
    {
        console.log("Error in fetch:",err)
    }
})





main.put('/update-user/:id', async(req,res) =>
{
    try{
        const id = Number(req.params.id)

        if(!id)
            return res.send({success:false, message:"Id not found"})

        const Alluser = await Register.findOne({id:id})

        if(!Alluser || Alluser.length === 0)
        {
            return res.send({success:false, message:"User Not found"})
        }

        const {name, email, password} = req.body

        if(!name || !email || !password)
            return res.send({success:false, message:"All fields are required"})

            const updateUser = await Register.updateOne({id:id},
            {
                $set:
                {
                    name :name,
                    email:email,
                    password:password
                }
            }
        )

        if(updateUser.modifiedCount > 0)
            return res.send({success:true, message:"Data updated Successfully"})
        else
            return res.send({success:false, message:"Data Not Updated"})
    }
    catch(err)
    {
       console.log("Error in Update :",err)
    }
})




main.listen(port, () =>console.log("Server running on port", port))
