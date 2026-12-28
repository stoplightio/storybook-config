const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const test = require('node:test');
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

  try {
    await new Promise(resolve => middleware.waitUntilValid(resolve));
    const outputFileSystem = middleware.context.outputFileSystem;
    outputFileSystem.writeFileSync(path.join(path.dirname(outputPath), 'secret.txt'), 'secret');

    assert.equal(middleware.getFilenameFromUrl('/assets/main.js'), path.join(outputPath, 'main.js'));
    const extra = {};
    assert.equal(middleware.getFilenameFromUrl('/assets../secret.txt', extra), undefined);
    assert.equal(extra.errorCode, 403);
  } finally {
    await new Promise((resolve, reject) => middleware.close(error => error ? reject(error) : resolve()));
  }
});
