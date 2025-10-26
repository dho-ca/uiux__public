import Velocity from 'velocity-animate'
import 'velocity-animate/velocity.ui.min.js'

const CoinTransitionMixin = {
  methods: {
    tListBeforeEnter (el) {
      Velocity(el, { scale: 5, translateY: -200, opacity: 0.2 })
    },
    tListEnter (el, done) {
      Velocity(el, { scale: 1, translateY: 0, opacity: 1 }, { duration: 100, easing: 'easeIn', complete: done })
    },
    tAwardBeforeEnter (el) {
      Velocity(el, { scale: 4.9, translateY: 60, opacity: 0.5 })
    },
    tAwardEnter (el, done) {
      let dur = 400
      Velocity(el, { rotateY: 90 }, { duration: dur, easing: 'easeIn' })
      Velocity(el, { rotateY: 0 }, { duration: dur })
      // Velocity(el, { rotateY: 90 }, { duration: dur })
      // Velocity(el, { scale: 2.5, translateY: 40, rotateY: 90 }, { duration: dur })
      Velocity(el, { scale: 1, translateY: 0, rotateY: 0, opacity: 1 }, {
        duration: dur,
        easing: 'easeIn',
        complete: done
      })
    },
    eAwardMouseOver (el) {
      let dur = 200
      Velocity(el.target, { scale: 0.9 }, { duration: dur })
    },
    eAwardMouseOut (el) {
      let dur = 400
      Velocity(el.target, { scale: 1.00 }, { duration: dur })
    },
    tBaseEnter (el, done) {
      let dur = 400
      Velocity(el, { scale: 1.0 }, { duration: dur })
      Velocity(el, { scale: 1.09 }, { duration: dur })
      Velocity(el, { scale: 1 }, { duration: dur, complete: done })
    },
    eBaseMouseOver (el) {
      let dur = 200
      Velocity(el.target, { scale: 0.9 }, { duration: dur })
    },
    eBaseMouseOut (el) {
      let dur = 400
      let finalScale = 1.0
      if (this.$route.name === this.route) {
        finalScale = 1.0
      }
      Velocity(el.target, { scale: finalScale }, { duration: dur })
    },
    eTrophyBaseMouseOver (el) {
      let dur = 200
      Velocity(el.target, { scale: 0.9, translateY: 0, opacity: 0.3 }, { duration: dur })
    },
    eTrophyBaseMouseOut (el) {
      let dur = 400
      Velocity(el.target, { scale: 1.00, translateY: 0, opacity: 0.7 }, { duration: dur })
    },
    eAnimateClick (event) {
      // console.log('Animating click')
      let finalScale = 1.0
      if (this.$route.name === this.route) {
        finalScale = 1.0
      }
      Velocity(event.target, { scale: 0.2 }, { duration: 300 })
      Velocity(event.target, { scale: 1.2 }, { duration: 100 })
      Velocity(event.target, { scale: finalScale }, { duration: 100 })
    }
  }
}

export { CoinTransitionMixin }
