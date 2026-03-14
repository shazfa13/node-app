import express from 'express'
import dotenv from 'dotenv'
import productRouter from './routes/productRoute.js'
dotenv.config()
const PORT = process.env.PORT 
const app = express()
app.set("view engine","ejs")
app.set("views","views")//views folder is in root directory
const startServer = () => {
    app.listen(PORT, () => {
        console.log("Server Started on port ${PORT}")
    })
}
app.use('/admin/products',productRouter)
startServer()