'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Products extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({salesman,Users}) {
      this.belongsTo(salesman ,{ foreignKey: 'salesman_id'}),
      this.belongsToMany(Users, {through: 'basket', foreignKey: "products_id", as:"shop" })
    }
  }
  Products.init({
    name: DataTypes.STRING,
    meat_type: DataTypes.STRING,
    image_url: DataTypes.TEXT,
    price_per_kg: DataTypes.INTEGER,
    description: DataTypes.STRING,
    salesman_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Products',
  });
  return Products;
};