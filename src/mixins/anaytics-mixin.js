const AnalyticsMixin = {
  methods: {
    trackPage () {
      this.$ga.event({
        eventCategory: 'arrived at page',
        eventAction: 'click',
        eventLabel: `to: ${this.$route.name}`
        // eventValue: 101
      })
    }
  },
  mounted: {
    // eslint-disable-next-line
    this.trackPage()
  }
}
export { AnalyticsMixin }
