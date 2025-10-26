<template>
  <div class="CopyOriginComponent">
    <markdown-copy>
      <p>Dan's story begins blasting through the cosmos, battling aliens while tucked away with his co-pilot, his
        stuffed Snoopy he's had since before he turned 1, every night as he closed his eyes.</p>
      <p>In his dream, was a spaceship with the best cockpit and navigation system in the universe.</p>

      <p>Real life sketches of his dream cockpits filled the his sketchbook, meticulously planning where he should
        optimally place the appropriate information and triggers he needed to survive the next battle with cosmic bad
        guys.</p>

      <h2>Dream to Reality</h2>
      <p>To breathe life into his designs, Dan learned to code. Painstakingly programming in various MS-DOS based
        languages - GW BASIC and Turbo Pascal - to name a few, he learned to render 3D buttons using basic drawing
        and fill commands. Right from the start, he even considered how his interfaces interacted with and provided
        feedback to the
        users.</p>

      <pull-quote>
        <p>No matter what the project, Dan's focus was always about putting the user first.</p>
      </pull-quote>

      <p>He then moved to C#, Java, Perl, PHP, Python or Javascript but his focus was always about putting the user
        first.</p>
    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'
  import PullQuote from '../structure/PullQuote'
  export default {
    name: 'CopyOrigin',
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
  .CopyOriginComponent {
  }
</style>
