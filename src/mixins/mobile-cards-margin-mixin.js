let MobileCardsMarginMixin = {
  computed: {
    mobileXMargins () {
      return {
        'mx-2': this.$vuetify.breakpoint.smAndDown
      }
    }
  }
}
export { MobileCardsMarginMixin }
