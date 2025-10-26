import { questions } from '../assets/questions'

function _getRouteIndex (currentRoute) {
  let routes = Object.keys(questions)
  let routeIndex = -1
  routes.forEach((r, index) => {
    if (r === currentRoute) {
      routeIndex = index
    }
  })
  return routeIndex
}

const RoutingMixin = {
  methods: {
    getPreviousRoute (currentRoute) {
      let routes = Object.keys(questions)
      let routeIndex = routes.indexOf(currentRoute)
      if (routeIndex > 0) {
        let newRoute = routes[routeIndex - 1].name
        return newRoute
      }
    },
    getNextRoute (currentRoute) {
      let routes = Object.keys(questions)
      let routeIndex = _getRouteIndex(currentRoute)

      if (routeIndex === routes.length - 1) {
        return 'congratulations'
      } else {
        if (routeIndex < (routes.length - 1)) {
          return routes[routeIndex + 1]
        }
      }


    }

  }
}

export { RoutingMixin }
