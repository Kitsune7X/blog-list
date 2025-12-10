import express from 'express';
import User from '../models/user';
import Blog from '../models/blog';

const testingRouter = express.Router();

// Delete all data in Database
testingRouter.post('/reset', async (req, res) => {
  User.deleteMany({});
  Blog.deleteMany({});

  res.status(204).end();
});

export default testingRouter;
