import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import { jsonApiResponseMiddleware, errorHandlerMiddleware } from "./middlewares/index";
import { eventRoutes } from "./routes/eventRoutes";
import swaggerOptions from "./docs/swagger.config";

const app = express();
const swaggerSpec = swaggerJSDoc(swaggerOptions);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(jsonApiResponseMiddleware);

// Routes
app.use("/api/events", eventRoutes);

// Swagger documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Error handler (doit être le dernier middleware)
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api/events`);
  console.log(`Swagger documentation available at http://localhost:${PORT}/api-docs`);
});
