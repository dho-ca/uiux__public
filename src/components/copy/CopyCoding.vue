<template>
  <div class="CopyCodingComponent">
    <p>
      I loved designing at an early age, drawing UX of various military aircraft cockpits and dream space ships. I had
      to ensure my laser and missile buttons were easy to access. Information, such as my heading and enemy location,
      had to be instantly available.
    </p>

    <p>
      In a nutshell, UI/UX to me was largely about the information management experience: how you <strong>manage
      information enroute to a decision</strong>.
    </p>

    <p>
      By the age of 12, I learnt to code to bring these ideas to life.
    </p>

    <pull-quote quote-type="idea">
      <p>A quick learner, having used Pascal, GWBASIC, Visual Basic, PERL, PHP, Python, Java, C, C#, Dart and now front
        end frameworks such as VueJS to create solutions for various user problems.</p>
    </pull-quote>

    <p>
      In many instances, while not officially having the “designer” job title, I created software while
      gathering user requirements, designing the UI and testing user response. I was doing this before UX became a
      defined industry.
    </p>

    <p>
      I can contribute my software development experience to not only facilitate effective
      communication with your software engineering team, but to help manage the build.
    </p>
  </div>
</template>

<script>
import PullQuote from '../structure/PullQuote'

export default {
  name: 'CopyCoding',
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
.CopyCodingComponent {
}
</style>
