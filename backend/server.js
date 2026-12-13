
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;


app.use(express.json());


const products = [
  {
    id: 1,
    name: "Shimmer Dry Oil",
    price: 145,
    currency: "EGP",
    description: "A beautiful shimmer dry oil."
  },
  {
    id: 2,
    name: "Niacinamide Serum",
    price: 200,
    currency: "EGP",
    description: "A skincare serum."
  },
  {
    id: 3,
    name: "Medical Mascara",
    price: 85,
    currency: "EGP",
    description: "A mascara product."
  },
  {
    id: 4,
    name: "Barrier Moisturizer",
    price: 80,
    currency: "EGP",
    description: "A moisturizing skincare product."
  }
];


app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Dr.Yoo Backend API",
    status: "Running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Dr.Yoo Backend is working"
  });
});


app.get("/api/products", (req, res) => {
  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  res.json({
    success: true,
    data: product
  });
});


app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required"
    });
  }

  console.log("New contact message:", {
    name,
    email,
    message
  });

  res.status(201).json({
    success: true,
    message: "Your message was received successfully"
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Dr.Yoo Backend running on port ${PORT}`);
});
