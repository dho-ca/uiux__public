<template>
  <div class="UserfirstComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Empathize With The User</template>
      <template #subtitle>Put A Smile On Their Face</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <markdown-copy>
        <p>Both in the coding and design world, Dan has learned to put the user first: that is, ensuring that the
          product solves a user need.</p>

        <h2>User's Needs Should Dictate Technology</h2>
        <p>Coders have the tendency to show off technology while designers have the tendency to show off their visual
          prowess. Dan understands this fallacy and keeps in mind the user's end goals and the ways to keep the user
          engaged on their journey to the solution.</p>
      </markdown-copy>
    </wrapper-responsive-center>
    <wrapper-responsive-center>
      <page-question :route="$route.name"
                     next="projects"/>
    </wrapper-responsive-center>
  </div>
</template>

<script>
  import PageQuestion from '../components/widgets/PageQuestion'
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  import HeroBackground from '../assets/hero-bg/userfirst.svg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import MarkdownCopy from '../components/structure/MarkdownCopy'

  export default {
    name: 'Userfirst',
    components: { MarkdownCopy, FullPageHero, WrapperResponsiveCenter, PageQuestion },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {},
    watch: {},
    mixins: [
      PageGuardMixin
    ],
    data: function () {
      return {
        heroBackground: HeroBackground
      }
    },
    methods: {},
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .UserfirstComponent {
  }
</style>
