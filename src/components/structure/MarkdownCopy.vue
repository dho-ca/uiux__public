<template>
  <div class="MarkdownCopyComponent mb-4 mt-0 mx-2 mx-sm-0" :class="[colorClass]">
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: 'MarkdownCopy',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      colorClass: {
        type: String,
        default: ''
      },
      source: {
        type: String,
        default: ''
      }
    },
    computed: {},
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

<style>
  .MarkdownCopyComponent {
    margin-top: var(--sp-12);
    margin-bottom: var(--sp-12);

    p {
      margin-top: 16px;
      margin-bottom: 16px;
    }

    h1, h2, h3 {
      font-family: var(--font-primary);
      margin-bottom: var(--sp-3);
      margin-top: var(--sp-15);
    }
  }
</style>
