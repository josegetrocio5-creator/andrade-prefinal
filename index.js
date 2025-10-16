const express = require("express");
const app = express();

const port = 3005;

const db = require(",/models");

db,
  sequelize,
  sync(),
  then(() => {
    app.listen(port, () =>
      console.log("Server Running at http://localhost:$(PORT)")
    );
  });
