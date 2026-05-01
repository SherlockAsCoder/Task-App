import { Router, Response, NextFunction } from "express";
import Task from "../models/task.model.js";
import { auth } from "../middlewares/auth.middleware.js";
import { role } from "../middlewares/role.middleware.js";
import { redis } from "../configs/redis.config.js";
import { taskSchema, taskUpdateSchema } from "../validators/auth.validator.js";

const router = Router();
router.use(auth);

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task CRUD operations
 */

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: Get all tasks for the logged-in user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks (served from Redis cache if available)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/", async (req: any, res: Response, next: NextFunction) => {
    try {
        const key = `tasks:${req.user.id}`;
        const cache = await redis.get(key);
        if (cache) {
            return res.json(JSON.parse(cache));
        }
        const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
        await redis.set(key, JSON.stringify(tasks), "EX", 60);
        res.json(tasks);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /api/v1/tasks/admin/all:
 *   get:
 *     tags: [Admin]
 *     summary: "[Admin only] Get all tasks from all users"
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All tasks across all users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 allOf:
 *                   - $ref: '#/components/schemas/Task'
 *                   - type: object
 *                     properties:
 *                       userId:
 *                         $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Forbidden – admin role required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/admin/all", role("admin"), async (req: any, res: Response, next: NextFunction) => {
    try {
        const tasks = await Task.find().populate("userId", "name email role").sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Create a new task
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskInput'
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/", async (req: any, res: Response, next: NextFunction) => {
    try {
        const data = taskSchema.parse(req.body);
        const task = await Task.create({ title: data.title, userId: req.user.id });
        await redis.del(`tasks:${req.user.id}`);
        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get a single task by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       404:
 *         description: Task not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/:id", async (req: any, res: Response, next: NextFunction) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.json(task);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     tags: [Tasks]
 *     summary: Update a task by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdateInput'
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Task not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/:id", async (req: any, res: Response, next: NextFunction) => {
    try {
        const data = taskUpdateSchema.parse(req.body);
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            { $set: data },
            { new: true, runValidators: true },
        );
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        await redis.del(`tasks:${req.user.id}`);
        res.json(task);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       204:
 *         description: Task deleted successfully
 *       404:
 *         description: Task not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete("/:id", async (req: any, res: Response, next: NextFunction) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        await redis.del(`tasks:${req.user.id}`);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

export default router;