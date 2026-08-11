import sharp from 'sharp';

const resizeImage = async (
  inputFilePath: string,
  outputFilePath: string,
  width: number,
  height: number
): Promise<string> => {
  await sharp(inputFilePath).resize({ width, height }).toFile(outputFilePath);

  return outputFilePath;
};

export default resizeImage;
