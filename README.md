# qxun-api-generator

Generate end-to-end type-safe TypeScript API clients from Swagger / OpenAPI specs.

## Installation

```bash
npm install -D qxun-api-generator
```

The generator also requires `openapi-generator` to be available on your machine:

```bash
brew install openapi-generator
```

## Usage

Create an `api.json` file in your project root:

```json
{
  "apis": [
    {
      "service": "user",
      "outputDir": "src/api",
      "path": "https://example.com/swagger.json",
      "httpPath": "import { http as globalAxios } from '../../utils/http'",
      "baseUrl": "/api"
    }
  ]
}
```

Then run:

```bash
npx qxun-api-generator
```

You can also provide a custom config path:

```bash
npx qxun-api-generator --input ./api.json
```

For protected Swagger URLs, pass an authorization header value:

```bash
npx qxun-api-generator --auth "Bearer <token>"
```

## License

ISC
