import express from 'express';
import { createMovie } from '../controller/movie.controller.js';

const router = express.Router();

router.post('/', createMovie);

export default router;

