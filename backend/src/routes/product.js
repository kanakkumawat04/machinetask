import express from 'express'
const router=express.Router()
import { createproduct,getproduct,getbyid, updating, deleting } from '../controllers/product.js'
import { protect } from '../middlewares/authmiddleware.js'
import upload from '../middlewares/upload.js'
router.post('/create',protect,upload.single('image'),createproduct)
router.get('/getall',getproduct)
router.get('/getbyid/:id',getbyid)
router.put('/update/:id',protect,upload.single('image'),updating)
router.delete('/delete/:id',protect,upload.single('image'),deleting)
export default router