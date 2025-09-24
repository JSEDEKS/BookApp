const db = require('../models');
const Publisher = db.Publisher;

module.exports = {
  list: async (req, res) => {
    const publishers = await Publisher.findAll({ include: db.Book });
    res.render('publishers/index', { publishers });
  },

  createForm: (req, res) => res.render('publishers/create'),

  create: async (req, res) => {
    const { name, phone, country } = req.body;
    if (!name || !phone || !country) return res.send('Todos los campos son requeridos.');
    await Publisher.create({ name, phone, country });
    res.redirect('/publishers');
  },

  editForm: async (req, res) => {
    const publisher = await Publisher.findByPk(req.params.id);
    res.render('publishers/edit', { publisher });
  },

  update: async (req, res) => {
    const { name, phone, country } = req.body;
    const publisher = await Publisher.findByPk(req.params.id);
    await publisher.update({ name, phone, country });
    res.redirect('/publishers');
  },

  deleteForm: async (req, res) => {
    const publisher = await Publisher.findByPk(req.params.id);
    res.render('publishers/delete', { publisher });
  },

  delete: async (req, res) => {
    const publisher = await Publisher.findByPk(req.params.id);
    await publisher.destroy();
    res.redirect('/publishers');
  }
};
