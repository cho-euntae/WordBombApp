import express from 'express'
import { validateWord } from '../controllers/wordController.js'

const router = express.Router()

router.post('/validate', validateWord)

export default router
