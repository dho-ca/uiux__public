<template>
  <div class="CopyCongratulationsComponent">
    <p>Thank you for taking the time and going through my site. I hope you enjoyed my presentation and feel that I
      can be a valuable part of your team.</p>

    <p>Here is a summary of how I could contribute to your team.</p>

    <summary-answers/>

    <!-- p>
      You may visit my design portfolio on <a href="https://www.behance.net/dho-ca" target="_blank"><span
      class="white--text font-weight-thin">Behance</span></a>.
    </p -->
    <p>
      I look forward to talking to you in person!
    </p>
  </div>
</template>

<script>
  import SummaryAnswers from '../widgets/SummaryAnswers'
  export default {
    name: 'CopyCongratulations',
    components: { SummaryAnswers },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {},
    watch: {},
    mixins: [],
    data: function () {
      return {}
    },
    methods: {},
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .CopyCongratulationsComponent {
  }
</style>
