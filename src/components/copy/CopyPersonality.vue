<template>
  <div class="CopyPersonalityComponent">
    <p>
      Creating a great experience does not stop at the application I am developing, but extends to the people around me.
    </p>

    <p>
      I love to mentor people and to continuously learn. As a captain and coach of my dragon boat team, I trained a team
      of completely new paddlers to win their division in their first regatta.
    </p>

    <p>
      I also coached martial arts and enjoy humbly exchanging ideas both with beginners and experienced fighters alike.
      Combat sports has taught me to quickly make committed decisions, learn to quickly, iteratively improve on those
      decisions, and to get back on my feet when I get knocked down.
    </p>

    <pull-quote quote-type="idea">
      Happy to exchange ideas, lifelong learner, deadline oriented
    </pull-quote>

    <p>
      I continuously seek to learn new technologies and apply design thought process to examine how they can improve
      peoples' lives. I also enjoy learning about different industries and exercise my creative muscles on them, using
      design thinking to solve problems in those industries.
    </p>

    <p>
      Having worked as a journalist - a job that requires very timely filing of photographs and stories - I'm also a
      very deadline oriented individual.
    </p>
  </div>
</template>

<script>
import PullQuote from '../structure/PullQuote'

export default {
  name: 'CopyPersonality',
  components: {PullQuote},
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
.CopyPersonalityComponent {
}
</style>
