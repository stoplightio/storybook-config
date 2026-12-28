/**
 * @jest-environment node
 */

const http = require('node:http');
const path = require('node:path');
const os = require('node:os');
const webpack = require('webpack');

const builderPath = require.resolve('@storybook/builder-webpack5/package.json');
const middlewarePath = require.resolve('webpack-dev-middleware', { paths: [builderPath] });
const createMiddleware = require(middlewarePath);

test('Storybook middleware serves assets without escaping the output directory', async () => {
  const outputPath = path.join(os.tmpdir(), 'storybook-middleware-test', 'output');
  const compiler = webpack({
    mode: 'development',
    entry: 'data:text/javascript,export default 1',
    output: { path: outputPath, filename: 'main.js', publicPath: '/assets' },
  });
  const middleware = createMiddleware(compiler, { publicPath: '/assets' });
  const server = http.createServer((request, response) => middleware(request, response, () => {
    response.statusCode = 404;
    response.end();
  }));

  try {
    await new Promise(resolve => middleware.waitUntilValid(resolve));
    const outputFileSystem = middleware.context.outputFileSystem;
    outputFileSystem.writeFileSync(path.join(path.dirname(outputPath), 'secret.txt'), 'secret');

    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const request = url => new Promise((resolve, reject) => {
      http.get({ host: '127.0.0.1', port: server.address().port, path: url }, response => {
        response.resume();
        response.on('end', () => resolve(response.statusCode));
        response.on('error', reject);
      }).on('error', reject);
    }, 20000);

    expect(await request('/assets/main.js')).toBe(200);
    expect(await request('/assets../secret.txt')).toBe(403);
  } finally {
    if (server.listening) {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
    await new Promise((resolve, reject) => middleware.close(error => error ? reject(error) : resolve()));
  }
});
