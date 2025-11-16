import express, { Request, Response } from 'express'
import cors from 'cors'
import {authRouter} from './routes/auth.routes'
import { userRouter } from './routes/user.routes'

declare global {
  namespace Express {
    interface Request {
      userID?:string
    }
  }
}

const app=express()

app.use(express.json())
app.use(cors())
app.use('/api/v1/auth',authRouter)
app.use('/api/v1/user',userRouter)

app.get('/api/v1/wakeup',(req:Request,res:Response)=>{
  res.json("Hello")
})

export default app