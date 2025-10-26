<template>
  <div class="PullQuoteComponent">
    <div class="pull-quote-wrapper my-10">
      <div class="mx-5 my-10 px-10 dh-font-pull-quote pull-quote-content" :class="pullQuoteBackground">
        <slot/>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'PullQuote',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      quoteType: {
        type: String,
        default: 'quote'
      }
    },
    computed: {
      pullQuoteBackground () {
        return {
          'pull-quote-content-quote': this.quoteType === 'quote',
          'pull-quote-content-idea': this.quoteType === 'idea'
        }
      }
    },
    watch: {},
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
  .PullQuoteComponent {
    .pull-quote-wrapper {
      border-top: 3px solid #f0f0f0;
      border-bottom: 3px solid #f0f0f0;

      .pull-quote-content {
        background-size: auto;
        background-repeat: no-repeat;
        background-position: top left;
      }

      .pull-quote-content-quote {
        background-image: url('../../assets/images/quote-bg.png');
      }

      .pull-quote-content-idea {
        background-image: url('../../assets/images/quote-bg-bulb.png');
      }
    }
  }
</style>
