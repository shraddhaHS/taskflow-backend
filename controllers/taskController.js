import mongoose from 'mongoose';
import Task from '../models/Task.js';

const createTask = async (req, res, next) => {
  try {
    const { title, description, priority } = req.body;

    const task = new Task({
      title,
      description,
      priority
    });

    const savedTask = await task.save();

    res.status(201).json({
      flag: 1,
      message: 'Task created successfully',
      data: savedTask,
      err: null
    });
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, page = 1, limit = 10 } = req.query;

    const query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const options = {
      page: parseInt(page),
      limit: Math.min(parseInt(limit), 50),
      sort: { createdAt: -1 }
    };

    const tasks = await Task.find(query)
      .sort(options.sort)
      .limit(options.limit)
      .skip((options.page - 1) * options.limit);

    const total = await Task.countDocuments(query);

    res.json({
      flag: 1,
      message: 'Tasks fetched successfully',
      data: {
        tasks,
        pagination: {
          currentPage: options.page,
          totalPages: Math.ceil(total / options.limit),
          totalTasks: total,
          hasNext: options.page * options.limit < total,
          hasPrev: options.page > 1
        }
      },
      err: null
    });
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        flag: 0,
        message: 'Invalid task ID',
        data: null,
        err: null
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        flag: 0,
        message: 'Task not found',
        data: null,
        err: null
      });
    }

    const allowedTransitions = {
      'todo': ['in-progress'],
      'in-progress': ['completed'],
      'completed': []
    };

    if (!allowedTransitions[task.status].includes(status)) {
      return res.status(400).json({
        flag: 0,
        message: `Invalid status transition from ${task.status} to ${status}`,
        data: null,
        err: null
      });
    }

    task.status = status;
    await task.save();

    res.json({
      flag: 1,
      message: 'Task status updated successfully',
      data: task,
      err: null
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        flag: 0,
        message: 'Invalid task ID',
        data: null,
        err: null
      });
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({
        flag: 0,
        message: 'Task not found',
        data: null,
        err: null
      });
    }

    res.json({
      flag: 1,
      message: 'Task deleted successfully',
      data: null,
      err: null
    });
  } catch (error) {
    next(error);
  }
};

export { createTask, getTasks, updateTaskStatus, deleteTask };