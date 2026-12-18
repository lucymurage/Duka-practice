exports.getProducts = (req, res) => {
  res.json([
    { id: 1, name: "Sugar", price: 180 },
    { id: 2, name: "Rice", price: 220 },
  ]);
};