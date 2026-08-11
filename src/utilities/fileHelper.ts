import path from 'path';

const getOutputFileName = (
  fileName: string,
  width: number,
  height: number
): string => {
  const ext = path.extname(fileName);
  const baseName = path.basename(fileName, ext);
  return `${baseName}-${width}px-${height}px${ext}`;
};

export default getOutputFileName;
