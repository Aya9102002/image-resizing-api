import supertest from 'supertest';
import app from '..';

const request = supertest(app);

describe('images apis', () => {
  it('returns 200 and resized image successfully', async () => {
    const response = await request.get('/image').query({
      fileName: 'encenadaport.jpg',
      width: 1000,
      height: 200,
    });
    expect(response.status).toBe(200);
  });

  it('returns 400 when query params are missing', async () => {
    const response = await request.get('/image').query({
      width: 100,
      height: 200,
    });

    expect(response.status).toBe(400);
  });

  it('returns 400 when width or height is not a valid number', async () => {
    const response = await request.get('/image').query({
      width: 'abc',
      height: 400,
    });
    expect(response.status).toBe(400);
  });

  it('returns 404 when image file does not exist', async () => {
    const response = await request.get('/image').query({
      fileName: 'nothing.jpg',
      width: 800,
      height: 400,
    });
    expect(response.status).toBe(404);
  });

  it('returns 400 when image width or height <= 0', async () => {
    const response = await request.get('/image').query({
      fileName: 'encenadaport.jpg',
      width: -200,
      height: 400,
    });
    expect(response.status).toBe(400);
  });
});
