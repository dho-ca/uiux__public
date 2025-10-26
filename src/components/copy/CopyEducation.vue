<template>
  <div class="CopyEducationComponent">
    <markdown-copy>
      <p>Dan brings to your project the best of a highly technical computer science program from the
        University of Waterloo and knowledge from Psychology, Management Science and Organizational
        Behavioural courses.</p>

      <p>He also received formal education in photojournalism.</p>

      <h2>Computer Science</h2>
      <p>Having prior knowledge and experience in software development allows Dan to communicate well with your
        engineering team.</p>

      <h2>Psychology</h2>
      <p>His education in Psychology allows Dan to understand the psychology behind various UX patterns and how they
        affect your users, helping him apply them more effectively to your project.</p>

      <h2>Photojournalism</h2>
      <p>Dan's photojournalism education and experience allows him to be a keen observer of human nature. It also
        helps him with design as they both emphasize similar characteristics in visual communication.</p>

      <h2>Copywriting<sup>+</sup></h2>
      <p>Dan's knowledge from copywriting and marketing concepts also help to reinforce product design and especially
        the persuasive design aspect of a user experience.</p>

      <p class="subtitle-2"><sup>+</sup> Information education through books, online courses or other sources.</p>
    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'

  export default {
    name: 'CopyEducation',
    components: { MarkdownCopy },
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
  .CopyEducationComponent {
  }
</style>
