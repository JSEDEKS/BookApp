const db = require('../models');
const Author = db.Author;

module.exports = {
  list: async (req, res) => {
    const authors = await Author.findAll({ include: db.Book });
    res.render('authors/index', { authors });
  },

  createForm: (req, res) => res.render('authors/create'),

  create: async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.send('Todos los campos son requeridos.');
    await Author.create({ name, email });
    res.redirect('/authors');
  },

  editForm: async (req, res) => {
    const author = await Author.findByPk(req.params.id);
    res.render('authors/edit', { author });
  },

  update: async (req, res) => {
    const { name, email } = req.body;
    const author = await Author.findByPk(req.params.id);
    await author.update({ name, email });
    res.redirect('/authors');
  },

  deleteForm: async (req, res) => {
    const author = await Author.findByPk(req.params.id);
    res.render('authors/delete', { author });
  },

  delete: async (req, res) => {
    const author = await Author.findByPk(req.params.id);
    await author.destroy();
    res.redirect('/authors');
  }
};
