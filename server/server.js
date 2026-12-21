import express from 'express'
import cors from 'cors'
import {db} from './config/database.js'
import tasksRoutes from './routes/tasksRoutes.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/tasks',tasksRoutes)

app.get('/api/health',async (req,res,next) => {
  try {
    await db.query('SELECT 1')
    res.json({status:'ok',database:'connected'})
  } catch (error) {
    next(error)
  }
})

app.use((error,req,res,next) => {
  if (error.status === 400) return res.status(400).json({message:'Проверьте JSON'})
  console.error(error.code || error.message)
  res.status(500).json({message:'Внутренняя ошибка сервера'})
})

const port = Number(process.env.PORT || 3001)
app.listen(port,'localhost',()=>console.log('Сервер запущен на http://localhost:'+port))
