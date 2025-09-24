module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  });

Category.associate = (models) => {
  Category.hasMany(models.Book, { foreignKey: 'categoryId' });
};


  return Category;
};

