<template>
  <div class="ProjectsComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Ideas Are Cheap</template>
      <template #subtitle>Execution is Everything</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-projects/>
    </wrapper-responsive-center>
    <wrapper-responsive-center>
      <page-question :route="$route.name"/>
    </wrapper-responsive-center>
  </div>
</template>

<script>
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  import PageQuestion from '../components/widgets/PageQuestion'
  import HeroBackground from '../assets/hero-bg/projects.svg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import PageCopy from '!raw-loader!../assets/copy/projects.md'
  import CopyProjects from '../components/copy/CopyProjects'

  export default {
    name: 'Projects.vue',
    components: {
      CopyProjects,
      FullPageHero, PageQuestion, WrapperResponsiveCenter
    },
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
        heroBackground: HeroBackground,
        pageCopy: PageCopy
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
  .ProjectsComponent {
  }
</style>
