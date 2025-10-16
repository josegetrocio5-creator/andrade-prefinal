mudule.exports = (sequelize, DatTypes) => {
  const booking = sequelize.define("booking", {
    booking_Date: {
      tytpe: DatTypes.STRING,
      allowNull: false,
    },
    seat_number: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DatTypes.STRING,
      allowNull: false,
    },
  });
  booking.associete = (models) => {
    booking.hasMany(models.passenger);
    booking.belongsTo(models.passenger);
  };
  return passenger;
};
