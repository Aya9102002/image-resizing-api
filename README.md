
## Scripts
```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start server
npm start

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run prettier
```

## Endpoints

### Image Resizing API
```
GET http://localhost:3000/image?fileName=encenadaport.jpg&width=500&height=300
```

#### Parameters
| Parameter|  Type  |      Description       |
|----------|--------|------------------------|
| fileName | string | Name of the image file |
| width    | number |    Width in pixels     |
| height   | number |    Height in pixels    |

#### Responses
| Status |        Description            |
|--------|-------------------------------|
| 200    | Image resized successfully    |
| 400    | Missing or invalid parameters |
| 404    | Image not found               |
| 500    | Server error                  |

## Caching
- First request: image gets resized and saved to `output/` folder
- Subsequent requests: serves the cached image directly from `output/` folder
- To test caching: delete images in `output/` folder and access the endpoint again