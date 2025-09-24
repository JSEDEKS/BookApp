const db = require('../models');
const Category = db.Category;
const { Op } = require('sequelize');

module.exports = {
  list: async (req, res) => {
    const categories = await Category.findAll({ include: db.Book });
    res.render('categories/index', { categories });
  },

  createForm: (req, res) => res.render('categories/create'),

  create: async (req, res) => {
    const { name, description } = req.body;
    if (!name || !description) return res.send('Todos los campos son requeridos.');
    await Category.create({ name, description });
    res.redirect('/categories');
  },

  editForm: async (req, res) => {
    const category = await Category.findByPk(req.params.id);
    res.render('categories/edit', { category });
  },

  update: async (req, res) => {
    const { name, description } = req.body;
    const category = await Category.findByPk(req.params.id);
    await category.update({ name, description });
    res.redirect('/categories');
  },

  deleteForm: async (req, res) => {
    const category = await Category.findByPk(req.params.id);
    res.render('categories/delete', { category });
  },

  delete: async (req, res) => {
    const category = await Category.findByPk(req.params.id);
    await category.destroy();
    res.redirect('/categories');
  }
};
