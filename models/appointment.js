'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Appointment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Appointment.belongsTo(models.User,{
        foreignKey:'customerId',
        foreignKey:'customerId',
        as:'customer'
      })

      Appointment.belongsTo(models.User,{
        foreignKey:'providerId',
        as:'provider'
      })

      Appointment.belongsTo(models.Service,{
        foreignKey:'serviceId',
        as:'service'
      })
    }
  }
  Appointment.init({
    customerId: DataTypes.INTEGER,
    providerId: DataTypes.INTEGER,
    serviceId: DataTypes.INTEGER,
    date: DataTypes.DATEONLY,
    startTime: DataTypes.STRING,
    endTime: DataTypes.STRING,
    status:{
      type:DataTypes.STRING,
      defaultValue:'booked'
    }
  }, {
    sequelize,
    modelName: 'Appointment',
  });
  return Appointment;
};