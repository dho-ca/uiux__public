<template>
  <div class="CopyDesignComponent">
    <markdown-copy>
      <p>
        “There’s an incoming blip on the radar, commander.”
      </p>
      <p>
        Across the narrow strait, the blip was fast approaching us. Intuitively, the operator toggled a switch to
        display commercial flight corridors.
      </p>
      <p>
        “It doesn’t seem to be It’s not flying in one of the commerical flight corridors, sir.”
      </p>
      <p>
        “What assets can we deploy to identify it?”
      </p>
      <h2>Battlefield Management</h2>


      <p>
        Dan was part of an HCI team that helped to design a Situational Awareness Display for the Canadian Military. The
        display on the warship is a battlefield management system that had to incorporate existing military nomenclature
        and visual elements, while enabling operators to simplify threat identification, detection and quickly take
        appropriate action.
      </p>
      <h2>Design is Life</h2>


      <p>
        Dan loved designing at an early age. As a child, he loved to draw designs for aircraft cockpits, plan the
        command and control systems for real time strategy games, as well as design martial arts weapon systems in his
        scrapbooks.
      </p>
      <pull-quote>
        He has a keen sense of observation that he uses to learn how things are done in his environment.
      </pull-quote>
      <p>
        He has a keen sense of observation that he uses to learn how things are done in his environment. He then
        codifies these processes and presents solutions with clear actions to improve the workflow.
      </p>
      <h2>Grant Management Software</h2>


      <p>
        When he was part of a grant writing team for an NGO. He identified key areas of inefficiencies in the workflow.
        He then resolved them by presenting a management software solution that allowed the grant team to easily keep
        track of their documents, funds raised and deadlines for reporting.
      </p>
    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'
  import PullQuote from '../structure/PullQuote'

  export default {
    name: 'CopyDesign',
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
  .CopyDesignComponent {
  }
</style>
