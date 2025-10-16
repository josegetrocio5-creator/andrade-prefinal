mudule.exports = (sequelize, DatTypes) => {
  const flight = sequelize.define("flight", {
    flight_number: {
      tytpe: DatTypes.STRING,
      allowNull: false,
    },
    departure: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    arrival: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    departure_time: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    arrival_time: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    available_saet: {
      type: DatTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DatTypes.STRING,
      allowNull: false,
    },
  });
  flight.associete = (models) => {
    flight.hasMany(models.booking);
  };
  return passenger;
};
