<template>
  <div class="CopyProjectsComponent">
    <markdown-copy>
      <p>Dan brings to the table experience from projects that range from ecommerce websites to military combat
        management systems.</p>

      <h2>Grant Management</h2>
      <p><em>Dan goes above and beyond what is needed in contributing to the team.</em></p>
      <p>One such example is when he was working on a grant writing team for an NGO. He observed how the team picked and
        stored information from various locations. When a document was required, sometimes it wasn't easy to locate. He
        then designed an optimized the work flow and created a management system for the team to easily manage
        the workflow and documents.</p>
      <pull-quote>
        <p>He then designed an optimized the work flow and created a management system.</p>
      </pull-quote>
      <h2>Battlefield Management</h2>
      <p>Management apps area favourite of Dan's. He loves being challenged to distill information down to the most
        important, ensure the system user gets that information and to make clear how to take the most useful courses of
        action based on that information.</p>
      <p>One of the projects he enjoyed working on was a situational awareness display for a naval warship, a form of
        battlefield management software.</p>
    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'
  import PullQuote from '../structure/PullQuote'

  export default {
    name: 'CopyProjects',
    components: { PullQuote, MarkdownCopy },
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
  .CopyProjectsComponent {
  }
</style>
