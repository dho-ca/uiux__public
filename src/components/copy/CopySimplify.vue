<template>
  <div class="CopySimplifyComponent">
    <markdown-copy>
      <p>
        Simplicity crucial to usability. If a product is to enhance the user’s life, it should be intuitive and can be
        used with little hassle.
      </p>
      <p>
        Minimal steps required to achieve a goal without much thought, or having all the necessary information to make a
        decision along with ability to take action at the fingertips of a user should be considered.
      </p>
      <pull-quote quote-type="idea">
        <p>Simplify the process from input to achieving a goal.</p>
      </pull-quote>
      <h2>Grant Management</h2>
      <p>
        I undertook a project to simplify grant management tool for an NGO.
      </p>
      <p>
        I had observed the inefficiencies that they encountered trying to put together their grants and report. I then
        created a system that would easily keep track of the documents, tasks, and other information that they needed to
        take the grant from initial prospecting to a submitted application. It also allowed the team to follow up after
        the application to keep track of how much money they made from the grants.
      </p>
      <p>
        It was essentially an intuitive, customized CRM for grant management.
      </p>
      <pull-quote quote-type="idea">
        <p>Help to make key decisions fast.</p>
      </pull-quote>

      <h2>Battlefield Management</h2>
      <p>One example of a key decision making management system where I was part of the design and prototyping team was
        a Battlefield Management system for the Canadian military.</p>
      <p>This system, which was to be aboard a Canadian warship, allowed the commanders to
        easily ascertain what assets they had at hand, to identify threats, and to take the appropriate actions with the
        assets to quickly deal with those threats.</p>
      <p>Any delay in making a decision or taking an action could mean disaster, as was the issue of hastily making an
        incorrect action.</p>


    </markdown-copy>
  </div>
</template>

<script>
import MarkdownCopy from '../structure/MarkdownCopy'
import PullQuote from '../structure/PullQuote'

export default {
  name: 'CopySimplify',
  components: {PullQuote, MarkdownCopy},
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
  created() {
  },
  mounted() {
  }
}
</script>

<style scoped>
.CopySimplifyComponent {
}
</style>
