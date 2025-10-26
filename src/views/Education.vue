<template>
  <div class="EducationComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Knowledge Isn't Yours</template>
      <template #subtitle>Until You Can Apply It</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-education/>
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
  import PageCopy from '!raw-loader!../assets/copy/education.md'
  import HeroBackground from '../assets/hero-bg/education.svg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyEducation from '../components/copy/CopyEducation'

  export default {
    name: 'Education',
    components: { CopyEducation, FullPageHero, WrapperResponsiveCenter, PageQuestion },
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
        pageCopy: PageCopy,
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
  .EducationComponent {
  }
</style>
