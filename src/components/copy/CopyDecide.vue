<template>
  <div class="CopyDecideComponent">
    <markdown-copy>
      <p>
        Another important idea, is to be able to assist the decision-making process of your users.
      </p>

      <p>Most times, you want them to make a very informed decision. Therefore, you have to put the right information at
        their fingertips, along with clear actions that they can take to accomplish that goal.</p>

      <pull-quote quote-type="idea">
        <p>Help to make key decisions fast.</p>
      </pull-quote>

      <h2>Battlefield Management</h2>
      <p>One example of a highly informed decision management system that I designed was a Battlefield Management system
        for the Canadian military.</p>
      <p>This system, which was to be aboard Canadian warship, allowed the commanders to
        easily ascertain what assets they had at hand, to identify threats, and to take the appropriate actions with the
        assets to quickly deal with those threats.</p>
      <p>Any delay in making a decision or taking an action could mean
        disaster, as was the dilemma or hastily making an incorrect action.</p>

    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'
  import PullQuote from '../structure/PullQuote'

  export default {
    name: 'CopyDecide',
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
  .CopyDecideComponent {
  }
</style>
