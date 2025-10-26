module.exports = {
  publicPath: process.env.node_env === 'production' ? '/uiux' : '/',
  // publicPath: process.env.node_env === 'production' ? '/dho_AbbaFurther' : '/',
  // publicPath: '/',
  devServer: {
    host: '0.0.0.0',
    // https: true,
    disableHostCheck: true,
    hot: true
  },
  pwa: {
    name: 'Dan Ho',
    themeColor: '#fe5000',
    workboxPluginMode: 'InjectManifest',
    workboxOptions: {
      // exclude: [/\.eot$/, /\.ttf$/],
      swSrc: 'src/service-worker.js'
      // clientsClaim: true,
      // skipWaiting: true,
      // navigateFallback: 'index.html',
      // runtimeCaching: [
      //   {
      //     urlPattern: new RegExp('http(.?)://pitch.danho.pro/.(?:png|gif|jpg|svg)'),
      //     handler: 'staleWhileRevalidate',
      //     options: {
      //       cacheName: 'images'
      //     }
      //   },
      //   {
      //     urlPattern: new RegExp('https://fonts.(?:googleapis|gstatic).com/(.*)'),
      //     handler: 'staleWhileRevalidate',
      //     options: {
      //       cacheName: 'googleFonts'
      //     }
      //
      //   },
      //   {
      //     urlPattern: /\.(?:woff|woff2)$/,
      //     handler: 'cacheFirst',
      //     options: {
      //       // Use a custom cache name for this route.
      //       cacheName: 'fonts',
      //       // Configure custom cache expiration.
      //       expiration: {
      //         maxEntries: 50,
      //         maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
      //         // Automatically cleanup if quota is exceeded.
      //         purgeOnQuotaError: true
      //       }
      //     }
      //   }
      // ]
    }
  }
}
