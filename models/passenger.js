mudule.exports = (sequelize, DatTypes) => {
  const passenger = sequelize.define("passenger", {
    fullname: {
      tytpe: DatTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DatTypes.STRING,
      allowNull: false,
    },
  });
  passenger.associete = (models) => {
    passenger.hasMany(models.booking);
    booking.belongsTo(models.passenger);
  };
  return passenger;
};
