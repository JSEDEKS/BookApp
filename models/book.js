module.exports = (sequelize, DataTypes) => {
  const Book = sequelize.define('Book', {
    title: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    coverImage: { type: DataTypes.STRING, allowNull: false }
  });

  Book.associate = (models) => {
    Book.belongsTo(models.Author, { foreignKey: 'authorId' });
    Book.belongsTo(models.Category, { foreignKey: 'categoryId' });
    Book.belongsTo(models.Publisher, { foreignKey: 'publisherId' });
  };

  return Book;
};
