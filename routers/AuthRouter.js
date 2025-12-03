const Express = require('express')
const RegisterModel = require('../models/RegisterSchema')
const Auth = require('../middleware/isAuth')
const Routers = Express.Router()

Routers.post('/register', async(req , res) =>
{
    try{
        const {name, email, password} = req.body

        if(!name || !email || !password)
            return res.send({success:false, message:"All fileds are required"})

        const User = await RegisterModel.findOne({email:email})

        if(User)
        {
            return res.send({success:false, message:"Alredy registered"})
        }

        const lastUser = await RegisterModel.findOne({}).sort({id:-1})
        const lastId =  lastUser ? lastUser.id +1 : 1;

        const newUser = new RegisterModel({
            id:lastId,
            name:name,
            email:email,
            password: password
        })

        const saveUser = await newUser.save()

        if(!saveUser)
            return res.status({success:false, message:"Not Saved"})

        return res.send({success: true, message: "Registered Successfully"})
    }
    catch(err)
    {
        console.log("Error in Register", err)
    }
})


Routers.post('/login', async(req, res)=>
{
     try{
        const { email, password} = req.body

        if(!email || !password)
            return res.send({success:false, message:"All fileds are required"})

        const User = await RegisterModel.findOne({email:email})

        if(!User)
        {
            return res.send({success:false, message:"User Not Found. Register and Try again"})
        }

        if(User.password !== password)
        {
            return res.send({success:false, message:"Invalid Password"})

        }

        req.session.user ={
            _id:User._id,
            name: User.name,
            email: User.email
        }

        if(!req.session.user)
        {
            return res.send({success:false, message:"Data Not Stored in Session"})

        }

        return res.send({success: true, message: "Login Successfully", datas: req.session.user})
    }
    catch(err)
    {
        console.log("Error in Register", err)
    }
})



Routers.get('/get-user',Auth, async(req, res) =>
{
    try
    {
    const Alluser = await RegisterModel.find()

    if(!Alluser)
        {
            return res.send({success:false, message:"Not User found"})
        }
        return res.send({success:true, message:"Data Fetch", users:Alluser})
    }
    catch(err)
    {
        console.log("Error in fetch:",err)
    }
})


Routers.get('/get-user/:id',async(req, res) =>
{
    try
    {
        const id = req.params.id

        if(!id)
            return res.status({success:false, message:"Id not found"})

            const Alluser = await RegisterModel.findOne({id:id})    

        if(!Alluser)
        {
            return res.send({success:false, message:"Not User found"})
        }
            return res.send({success:true, message:"Data Fetch", users:Alluser})

    }
    catch(err)
    {
        console.log("Error in fetch:",err)
    }
})


Routers.put('/update-user/:id', async(req,res) =>
{
    try{
        const id = req.params.id

        if(!id)
            return res.status({success:false, message:"Id not found"})

            const Alluser = await RegisterModel.findOne({id:id})

            if(!Alluser)
            {
                return res.send({success:false, message:"Not User found"})
            }

            const {name, email, password} = req.body

        if(!name || !email || !password)
            return res.send({success:false, message:"All fileds are required"})

            const updateUser = await RegisterModel.updateOne({id:id},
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
            return res.send({success:true, message:"update data Successfull"})
        else
            return res.send({success:false, message:"Data Not Update"})
    }
    catch(err)
    {
       console.log("Error in Update :",err)
    }
})

// Delete the user

Routers.delete('/user-delete/:id', async(req, res) =>
{
    try{
     const id = req.params.id

        if(!id)
            return res.status({success:false, message:"Id not found"})

            const Alluser = await RegisterModel.findOne({id:id})

            if(!Alluser)
            {
                return res.send({success:false, message:"Not User found"})
            }
const deleteUser = await RegisterModel.deleteOne({id: id})

if(deleteUser.modifiedCount > 0)
    return res.send({success :true, message:"Delete User Successful"})
else{
    return res.send({success :false, message:"Deelet Process Not Occur"})

}
    }
    catch(err)
    {
        console.log("Error in fetch:",err)
    return res.send({success :false, message:"Trouble in delete the user. please contact Admin"})

    }
})

module.exports = Routers
