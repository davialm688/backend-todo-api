module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: 'current'
        },
        modules: 'commonjs',
        useBuiltIns: 'entry',
        corejs: 3,
        shippedProposals: true
      }
    ]
  ],
  ignore: [
    'node_modules',
    'dist',
    'coverage'
  ],
  env: {
    test: {
      plugins: []
    }
  }
};