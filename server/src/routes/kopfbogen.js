import express from 'express';
import {
  getAllKopfbogen,
  getKopfbogenById,
  createKopfbogen,
  updateKopfbogen,
  deleteKopfbogen
} from '../controllers/kopfbogenController.js';

const router = express.Router();

router.get('/', getAllKopfbogen);
router.get('/:id', getKopfbogenById);
router.post('/', createKopfbogen);
router.put('/:id', updateKopfbogen);
router.delete('/:id', deleteKopfbogen);

export default router;
