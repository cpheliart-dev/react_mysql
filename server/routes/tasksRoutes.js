import {Router} from 'express'
import {getTasks,getTask,createTask,updateTask,deleteTask} from '../controllers/tasksController.js'

const router = Router()
const handle = fn => (req,res,next) => fn(req,res).catch(next)

router.param('id', (req,res,next,id) => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number < 1) {
    return res.status(400).json({message:'Некорректный номер задачи'})
  }
  req.taskId = number
  next()
})

router.get('/',handle(getTasks))
router.get('/:id',handle(getTask))
router.post('/',handle(createTask))
router.patch('/:id',handle(updateTask))
router.delete('/:id',handle(deleteTask))

export default router
