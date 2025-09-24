const db = require('../models');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const Book = db.Book;
const Author = db.Author;
const Category = db.Category;
const Publisher = db.Publisher;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

module.exports = {
  list: async (req, res) => {
    const books = await Book.findAll({ include: [Author, Category, Publisher] });
    res.render('books/index', { books });
  },

  createForm: async (req, res) => {
    const authors = await Author.findAll();
    const categories = await Category.findAll();
    const publishers = await Publisher.findAll();
    if (!authors.length || !categories.length || !publishers.length) {
      return res.send('Debe crear autores, categorías y editoriales antes de crear libros.');
    }
    res.render('books/create', { authors, categories, publishers });
  },

  create: async (req, res) => {
  const { title, year, authorId, categoryId, publisherId } = req.body;
  const coverImage = req.file.filename;

  const book = await Book.create({ title, year, coverImage, authorId, categoryId, publisherId });

  // Obtener toda la info relacionada
  const [author, category, publisher] = await Promise.all([
    Author.findByPk(authorId),
    Category.findByPk(categoryId),
    Publisher.findByPk(publisherId),
  ]);

  const imagePath = path.join(__dirname, '..', 'public', 'uploads', coverImage);
  const cid = 'coverimage@bookapp.dev'; 

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: author.email,
    subject: '¡Se ha publicado un libro de tu autoría!',
    html: `
      <div style="background-color: #e8f0fe; padding: 20px; font-family: 'Segoe UI', sans-serif;">
  <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 6px 12px rgba(0,0,0,0.1);">
    
    <div style="background-color: #4a90e2; color: #ffffff; padding: 25px; text-align: center; border-top-left-radius: 10px; border-top-right-radius: 10px;">
      <h2 style="margin: 0; font-size: 1.8em;">LibroPlus</h2>
      <p style="margin: 5px 0 0; font-size: 1.1em;">¡Tu nueva obra ya está disponible!</p>
    </div>
    
    <div style="padding: 30px; line-height: 1.7;">
      <h3 style="color: #2c3e50;">¡Enhorabuena, ${author.name}!</h3>
      <p>Nos complace informarte que tu nuevo libro ha sido publicado exitosamente en nuestra plataforma. Aquí tienes un resumen:</p>
      
      <div style="border-top: 1px solid #dfe6e9; border-bottom: 1px solid #dfe6e9; padding: 20px 0; margin: 20px 0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding-right: 20px; vertical-align: top; width: 120px;">
              <img src="cid:${cid}" alt="Portada de ${title}" style="width: 120px; height: auto; border-radius: 6px; border: 1px solid #ccc;">
            </td>
            <td style="vertical-align: top;">
              <h4 style="margin-top: 0; margin-bottom: 10px; color: #4a90e2; font-size: 1.3em;">${title}</h4>
              <p style="margin: 5px 0;"><strong>Año:</strong> ${year}</p>
              <p style="margin: 5px 0;"><strong>Género:</strong> ${category.name}</p>
              <p style="margin: 5px 0;"><strong>Editorial:</strong> ${publisher.name}</p>
            </td>
          </tr>
        </table>
      </div>

      <p>Gracias por compartir tu talento con nuestra comunidad. ¡Esperamos que esta publicación sea todo un éxito!</p>
    </div>
    
    <div style="background-color: #f1f1f1; text-align: center; padding: 20px; font-size: 0.85em; color: #555555; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px;">
      <p style="margin: 0;">Con aprecio,<br>El equipo de LibroPlus</p>
      <p style="margin: 5px 0;">© 2025 LibroPlus. Todos los derechos reservados.</p>
    </div>

  </div>
</div>

    `,
    attachments: [{
      filename: coverImage,
      path: imagePath,
      cid: cid
    }]
  });

  res.redirect('/books');
},


  editForm: async (req, res) => {
    const book = await Book.findByPk(req.params.id);
    const authors = await Author.findAll();
    const categories = await Category.findAll();
    const publishers = await Publisher.findAll();
    res.render('books/edit', { book, authors, categories, publishers });
  },

  update: async (req, res) => {
    const { title, year, authorId, categoryId, publisherId } = req.body;
    const book = await Book.findByPk(req.params.id);
    const coverImage = req.file ? req.file.filename : book.coverImage;

    await book.update({ title, year, coverImage, authorId, categoryId, publisherId });
    res.redirect('/books');
  },

  deleteForm: async (req, res) => {
    const book = await Book.findByPk(req.params.id);
    res.render('books/delete', { book });
  },

  delete: async (req, res) => {
    const book = await Book.findByPk(req.params.id);
    await book.destroy();
    res.redirect('/books');
  }
};
