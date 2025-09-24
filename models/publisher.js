module.exports = (sequelize, DataTypes) => {
  const Publisher = sequelize.define('Publisher', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

Publisher.associate = (models) => {
  Publisher.hasMany(models.Book, { foreignKey: 'publisherId' });
};


  return Publisher;
};

