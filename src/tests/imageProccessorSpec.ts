import path from 'node:path';
import resizeImage from '../utilities/imageProcessor';
import PATHS from '../utilities/paths';
import getOutputFileName from '../utilities/fileHelper';

describe('Image proccessing test', () => {
  const trueObj = {
    imageName: 'encenadaport.jpg',
    width: 300,
    height: 300,
  };

  const falseObj = {
    imageName: 'hi.jpg',
    width: 800,
    height: 500,
  };

  it('resize image successfully', async () => {
    const inputFilePath = path.join(PATHS.image, trueObj.imageName);
    const outputFilePath = path.join(
      PATHS.output,
      getOutputFileName(trueObj.imageName, trueObj.width, trueObj.height)
    );

    await expectAsync(
      resizeImage(inputFilePath, outputFilePath, trueObj.width, trueObj.height)
    ).toBeResolved();
  });

  it('throw error when image doesnt exist', async () => {
    const inputFilePath = path.join(PATHS.image, falseObj.imageName);

    const outputFilePath = path.join(
      PATHS.output,
      getOutputFileName(falseObj.imageName, falseObj.width, falseObj.height)
    );
    await expectAsync(
      resizeImage(
        inputFilePath,
        outputFilePath,
        falseObj.width,
        falseObj.height
      )
    ).toBeRejected();
  });
});
