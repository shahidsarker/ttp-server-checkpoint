let plants = [
  {
    id: 1,
    name: "Snake Plant",
    type: "Succulent",
    sunlight: "Low",
    watered: true,
  },
  { id: 2, name: "Pothos", type: "Vine", sunlight: "Medium", watered: false },
  {
    id: 3,
    name: "Monstera",
    type: "Tropical",
    sunlight: "Medium",
    watered: true,
  },
  {
    id: 4,
    name: "Cactus",
    type: "Succulent",
    sunlight: "High",
    watered: false,
  },
];

let nextId = 5;

const port = process.env.PORT || 8080;

const express = require("express");
const app = express();

app.use(express.json());

const router = express.Router();

router.get("/api/plants/", (req, res) => {
  if (req.query["type"]) {
    return res.json(plants.filter((p) => p.type === req.query["type"]));
  }
  return res.json(plants);
});

app.use(router);

app.listen(port, () => {
  console.log(`Server running on port ${port}`, new Date());
});
