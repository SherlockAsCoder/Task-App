import swaggerJsdoc from "swagger-jsdoc";

export const specs = swaggerJsdoc({
    definition: {
        openapi: "3.0.0",
        info: {
            title: "TaskApp API",
            version: "1.0.0",
            description: "Scalable REST API with Authentication & Role-Based Access Control",
        },
        servers: [
            {
                url: "http://localhost:5000",
                description: "Development server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                RegisterInput: {
                    type: "object",
                    required: ["name", "email", "password"],
                    properties: {
                        name: { type: "string", example: "Jane Doe" },
                        email: { type: "string", example: "jane@example.com" },
                        password: { type: "string", example: "secret123" },
                    },
                },
                LoginInput: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: { type: "string", example: "jane@example.com" },
                        password: { type: "string", example: "secret123" },
                    },
                },
                TaskInput: {
                    type: "object",
                    required: ["title"],
                    properties: {
                        title: { type: "string", example: "Buy groceries" },
                    },
                },
                TaskUpdateInput: {
                    type: "object",
                    properties: {
                        title: { type: "string", example: "Buy groceries" },
                        completed: { type: "boolean", example: true },
                    },
                },
                Task: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "664f1c2e8a1b2c3d4e5f6789" },
                        title: { type: "string", example: "Buy groceries" },
                        completed: { type: "boolean", example: false },
                        userId: { type: "string", example: "664f1c2e8a1b2c3d4e5f0001" },
                        createdAt: { type: "string", example: "2024-05-23T10:00:00.000Z" },
                        updatedAt: { type: "string", example: "2024-05-23T10:00:00.000Z" },
                    },
                },
                User: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "664f1c2e8a1b2c3d4e5f0001" },
                        name: { type: "string", example: "Jane Doe" },
                        email: { type: "string", example: "jane@example.com" },
                        role: { type: "string", example: "user" },
                        createdAt: { type: "string", example: "2024-05-23T10:00:00.000Z" },
                    },
                },
                Error: {
                    type: "object",
                    properties: {
                        message: { type: "string", example: "Error message" },
                    },
                },
            },
        },
    },
    apis: [
        "./src/routes/*.ts",
        "./dist/routes/*.js",
    ],
});