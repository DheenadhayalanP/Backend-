const express = require('express')
require('dotenv').config()
const mongoose = require('mongoose')
const ejs = require('ejs')
const path = require('path')
const session = require('express-session')
const MongoDbSession = require('connect-mongodb-session')(session)
const cors = require('cors')

const AuthRouter = require('./routers/AuthRouter')


const app = express();

const port = process.env.PORT


app.use(cors({
    origin:['http://localhost:3000','http://localhost:3001'],
    credentials:true
}))

app.set('view engine', 'ejs')


app.use(express.json())
app.use(express.urlencoded({ extended: true }))

mongoose.connect(process.env.MONGODB)
    .then(() => console.log("MongoDb connect Successful"))
    .catch(err => console.log("Error in connect", err))


const Store = new MongoDbSession({
    uri: process.env.MONGODB,
    collection: 'Session'
})

app.use(session({
    secret: process.env.Key,
    resave: false,
    saveUninitialized: false,
    store: Store,
    // cookie:{
    //     httpOnly:true,
    //     secure: true,
    //     sameSite:'none'
    // }
}))



app.use(express.static(path.join(__dirname, 'public')))
app.get('/apps', (req, res) => {
    return res.render('sample', { data: { names: "frferfjuef", age: "8778" } })
})

app.use(AuthRouter)




app.listen(port, () => console.log("server is running", port))


