module.exports = {
  devServer: {
    host: 'localhost',
    port: 8080,
    allowedHosts: 'auto'
  }
}

const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true
})
