// importScripts('https://storage.googleapis.com/workbox-cdn/releases/4.3.1/workbox-sw.js')

/**
 * skip waiting for service workers
 */
self.addEventListener("message", (e)=>{
  console.log('Calling skipWaiting()')
  if (e.data.action=='skipWaiting') self.skipWaiting()
})


// Cache the Google Fonts stylesheets with a stale while revalidate strategy.
if (workbox) {

  self.__precacheManifest = [].concat(self.__precacheManifest || [])
  workbox.precaching.suppressWarnings()
  workbox.precaching.precacheAndRoute(self.__precacheManifest, {})

  console.log('Workbox loaded ...')
  workbox.routing.registerRoute(
    /^https:\/\/pitch\.danho\.pro\/.*(?:png|gif|jpg|svg)/,
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: 'pitch-images'
    })
  )

  workbox.routing.registerRoute(
    /^https:\/\/fonts\.googleapis\.com/,
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: 'google-fonts-stylesheets'
    })
  )

// Cache the Google Fonts webfont files with a cache first strategy for 1 year.
  workbox.routing.registerRoute(
    /^https:\/\/fonts\.gstatic\.com/,
    new workbox.strategies.CacheFirst({
      cacheName: 'google-fonts-webfonts',
      plugins: [
        new workbox.cacheableResponse.Plugin({
          statuses: [0, 200]
        }),
        new workbox.expiration.Plugin({
          maxAgeSeconds: 60 * 60 * 24 * 365
        })
      ]
    })
  )
} else {
  console.log('workbox did not load')
}

