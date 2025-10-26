const PageGuardMixin = {
  mounted () {
    if (!this.$store.state.game.showCoinList) {
      this.$router.push({ name: 'home' })
    }
  }
}
export { PageGuardMixin }
