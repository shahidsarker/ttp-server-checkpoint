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
  try {
    if (req.query["type"]) {
      return res.json(plants.filter((p) => p.type === req.query["type"]));
    }
    return res.json(plants);
  } catch (error) {
    console.log(error);
  }
});

router.get("/api/plants/:id", async (req, res) => {
  try {
    const plant = plants.find((p) => p.id === Number(req.params.id));
    if (plant) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return res.json(plant);
    } else {
      return res.status(404).send(`Plant with id '${req.params.id}' not found`);
    }
  } catch (error) {
    console.log(error);
  }
});

router.post("/api/plants", (req, res) => {
  try {
    const { name, type, sunlight, watered } = req.body;
    const newPlant = { id: nextId++, name, type, sunlight, watered };
    plants.push(newPlant);
    res.status(201).json(newPlant);
  } catch (error) {
    console.log(error);
  }
});

router.patch("/api/plants/:id", (req, res) => {
  try {
    const updates = req.body;
    const plant = plants.find((p) => p.id === Number(req.params.id));
    if (plant) {
      for (let key in updates) {
        if (plant[key] !== undefined) plant[key] = updates[key];
      }
      res.json(plant);
    } else {
      return res.status(404).send(`Plant with id '${req.params.id}' not found`);
    }
  } catch (error) {
    console.log(error);
  }
});

app.use(router);

app.listen(port, () => {
  console.log(`Server running on port ${port}`, new Date());
});
