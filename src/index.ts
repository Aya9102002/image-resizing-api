import express from 'express';
import imageRouter from './routes/imageRoute';
import logger from './middlewares/logger';
const port = 3000;

const app = express();

app.use(logger);

app.use('/image', imageRouter);

app.listen(port, () => {
  console.log(`listening to port ${port}`);
});

export default app;
