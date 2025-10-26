<template>
  <div class="CopyWritingComponent">
    <markdown-copy>


      <p>
        A friendly pitbull, mistaken for another breed of dog, was accidentally purchased at a flea market by his owner.
        He added lots of love and joy to his owner’s life. He might lose his own. His breed is banned where his owner
        resides.
      </p>
      <p>
        The community needs to be moved to action to defend the life of this dog. People need to be made more aware of
        the situation. The words a journalist chooses to use could lead to life or death for this innocent dog and
        others who end up in his situation.
      </p>
      <h2>Writing in UX</h2>


      <p>
        What does journalism and UX Writing have in common? They both attempt to use clear, concise words end emotions
        to move people to action.
      </p>
      <pull-quote>
        Well written text can help to create a simple and clear experience for the user.
      </pull-quote>
      <p>
        While visual elements are important, words are also crucial to the user experience. Well written text can create
        a simple and clear experience for the user.
      </p>
      <p>
        Call to action buttons with more engaging labels could lead to more clicks. Menu items, clearly and concisely
        labeled, could improve the user experience by enabling quicker and less error prone selections.
      </p>
      <p>
        Dan can contribute his experience from journalism and copywriting to compliment the visual elements in a UX
        project.
      </p>


    </markdown-copy>
  </div>
</template>

<script>
  import MarkdownCopy from '../structure/MarkdownCopy'
  import PullQuote from '../structure/PullQuote'

  export default {
    name: 'CopyWriting',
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
  .CopyWritingComponent {
  }
</style>
