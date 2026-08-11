import { promises as fspromise } from 'fs';
import express from 'express';
import PATHS from '../utilities/paths';
import path from 'path';
import resizeImage from '../utilities/imageProcessor';
import getOutputFileName from '../utilities/fileHelper';

const imageRouter = express.Router();

interface imageResizing {
  width: string;
  height: string;
  fileName: string;
}

imageRouter.get(
  '/',
  async (
    req: express.Request<unknown, unknown, unknown, imageResizing>,
    res: express.Response
  ) => {
    const query: imageResizing = req.query;
    if (!query.fileName || !query.height || !query.width)
      return res.status(400).send('missing query parameters!');

    const width = parseInt(query.width);
    const height = parseInt(query.height);

    if (isNaN(width) || isNaN(height))
      return res.status(400).send('height and width must be numbers!');

    try {
      const imagesFile = await fspromise.readdir(PATHS.image);
      if (!imagesFile.includes(query.fileName))
        return res.status(404).send('Image not found');

      if (width <= 0 || height <= 0)
        return res
          .status(400)
          .send('width and height must be positive numbers!');

      const outputImagesFile = await fspromise.readdir(PATHS.output);
      const inputFilePath = path.join(PATHS.image, query.fileName);
      const outputFileName = getOutputFileName(query.fileName, width, height);
      const outputFilePath = path.join(PATHS.output, outputFileName);
      if (!outputImagesFile.includes(outputFileName)) {
        const resizedImage = await resizeImage(
          inputFilePath,
          outputFilePath,
          width,
          height
        );

        res.status(200).sendFile(resizedImage);
      } else {
        res.status(200).sendFile(outputFilePath);
      }
    } catch (err) {
      res.status(500).send(`something went wrong: ${err}`);
    }
  }
);

export default imageRouter;
