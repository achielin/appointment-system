'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Service.belongsToMany(models.User,{
        through:models.ProviderService,
        foreignKey:'serviceId',
        as:'providers'
      })
      Service.belongsTo(models.User,{
        foreignKey:'createdBy',
        as:'creator'
      })
    }
  }
  Service.init({
    name: {
      type:DataTypes.STRING,
      allowNull:false
    },
    description:{
      type:DataTypes.STRING
    },
    createdBy: {
      type:DataTypes.INTEGER,
      allowNull:false
    }

  }, {
    sequelize,
    modelName: 'Service',
  });
  return Service;
};