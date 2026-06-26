import express from 'express';
const router = express.Router();

// Baseline route to verify setup
router.get('/test', (req, res) => {
    res.json({ message: "Movie route is working!" });
});

export default router;
