import {db} from '../config/database.js'

function formatTask(row) {
  return {...row, done:Boolean(row.done)}
}

function validText(text) {
  return typeof text === 'string' && text.trim().length > 0 && [...text.trim()].length <= 255
}

async function findTask(id) {
  const [rows] = await db.execute('SELECT * FROM tasks WHERE id = ?', [id])
  return rows[0] && formatTask(rows[0])
}

export async function getTasks(req,res) {
  const term = String(req.query.q || '').trim()
  const [rows] = term
    ? await db.execute('SELECT * FROM tasks WHERE INSTR(text, ?) > 0 ORDER BY id', [term])
    : await db.execute('SELECT * FROM tasks ORDER BY id')
  res.json(rows.map(formatTask))
}

export async function getTask(req,res) {
  const task = await findTask(req.taskId)
  if (!task) return res.status(404).json({message:'Задача не найдена'})
  res.json(task)
}

export async function createTask(req,res) {
  const {text,done = false} = req.body
  if (!validText(text) || typeof done !== 'boolean') {
    return res.status(400).json({message:'Проверьте название и статус задачи'})
  }
  const [result] = await db.execute(
    'INSERT INTO tasks (text, done) VALUES (?, ?)', [text.trim(),Number(done)]
  )
  res.status(201).json(await findTask(result.insertId))
}

export async function updateTask(req,res) {
  const {text,done} = req.body
  if ((text === undefined && done === undefined) ||
      (text !== undefined && !validText(text)) ||
      (done !== undefined && typeof done !== 'boolean')) {
    return res.status(400).json({message:'Некорректные данные задачи'})
  }
  await db.execute(
    'UPDATE tasks SET text = COALESCE(?, text), done = COALESCE(?, done) WHERE id = ?',
    [text === undefined ? null : text.trim(), done === undefined ? null : Number(done), req.taskId]
  )
  await getTask(req,res)
}

export async function deleteTask(req,res) {
  const [result] = await db.execute('DELETE FROM tasks WHERE id = ?', [req.taskId])
  if (!result.affectedRows) return res.status(404).json({message:'Задача не найдена'})
  res.status(204).end()
}
