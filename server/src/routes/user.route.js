import { Router } from 'express'
import { createUser, deleteUser, getAllUsers, getOneUser, updateImg, updateUser } from '../controllers/user.controller.js'
import { OnlyAdmins, ProtectedRoute } from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', ProtectedRoute, OnlyAdmins, getAllUsers)
router.get('/:id', ProtectedRoute, OnlyAdmins, getOneUser)
router.post('/', ProtectedRoute, OnlyAdmins, createUser)
router.delete('/:id', ProtectedRoute, OnlyAdmins, deleteUser)
router.put('/:id', ProtectedRoute, updateUser)

// Todo: Hacer la comprobación de subir imagen en base 64, front requerido
router.post('/update-img', ProtectedRoute, updateImg)

export default router