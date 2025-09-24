module.exports = (sequelize, DataTypes) => {
  const Author = sequelize.define('Author', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } }
  });

  Author.associate = (models) => {
    Author.hasMany(models.Book, { foreignKey: 'authorId' });
  };

  return Author;
};
