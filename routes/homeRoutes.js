const express = require('express');
const router = express.Router();
const db = require('../models');
const { Op } = require('sequelize');

router.get('/', async (req, res) => {
  const { title, categories } = req.query;
  const where = {};
  const categoryFilter = categories ? [].concat(categories) : null;

  if (title) {
    where.title = { [Op.like]: `%${title}%` };
  }
  if (categoryFilter) {
    where.categoryId = { [Op.in]: categoryFilter };
  }

  const books = await db.Book.findAll({
    where,
    include: [db.Author, db.Category, db.Publisher]
  });

  const allCategories = await db.Category.findAll();

  res.render('home', { books, allCategories, filters: { title, categoryFilter } });
});

router.get('/book/:id', async (req, res) => {
  const book = await db.Book.findByPk(req.params.id, {
    include: [db.Author, db.Category, db.Publisher]
  });

  if (!book) return res.send('Libro no encontrado');

  res.render('bookDetail', { book });
});

module.exports = router;
