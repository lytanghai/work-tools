import express from 'express';
import pkg from 'bakong-khqr';
const { decodeKHQR } = pkg;

const router = express.Router();

router.post('/decode', (req, res) => {
  const { qrString } = req.body;
  try {
    console.log(pkg.BakongKHQR.decode(qrString))
    const decoded = pkg.BakongKHQR.decode(qrString);
    res.json({ decoded });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
