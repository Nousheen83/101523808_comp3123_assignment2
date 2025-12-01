const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Employee = require('../models/Employee');
const { check, validationResult } = require('express-validator');

const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'comp3123_employees',
    allowed_formats: ['jpg','jpeg','png']
  }
});

const parser = multer({ storage });

// Create employee (with optional image)
router.post('/', auth, parser.single('profileImage'), [
  check('name','Name required').notEmpty()
], async (req,res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { name, email, department, position, phone } = req.body;
    const profileImage = req.file ? req.file.path : undefined; // Cloudinary URL
    const emp = new Employee({
      name, email, department, position, phone, profileImage, createdBy: req.user.id
    });
    await emp.save();
    res.json(emp);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get all employees (for user)
router.get('/', auth, async (req,res) => {
  try {
    const emps = await Employee.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.json(emps);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get employee by id
router.get('/:id', auth, async (req,res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Not found' });
    if (emp.createdBy.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });
    res.json(emp);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update (allow image)
router.put('/:id', auth, parser.single('profileImage'), async (req,res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Not found' });
    if (emp.createdBy.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    const up = {};
    ['name','email','department','position','phone'].forEach(k => {
      if (req.body[k]) up[k] = req.body[k];
    });
    if (req.file && req.file.path) up.profileImage = req.file.path;

    const updated = await Employee.findByIdAndUpdate(req.params.id, { $set: up }, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Delete
router.delete('/:id', auth, async (req,res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Not found' });
    if (emp.createdBy.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Search /employees/search?department=Sales&position=Manager
router.get('/search', auth, async (req,res) => {
  try {
    const { department, position } = req.query;
    const q = { createdBy: req.user.id };
    if (department) q.department = new RegExp(department, 'i');
    if (position) q.position = new RegExp(position, 'i');
    const emps = await Employee.find(q).sort({ createdAt: -1 });
    res.json(emps);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
