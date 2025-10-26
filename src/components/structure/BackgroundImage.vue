<template>
  <div class="BackgroundImageComponent">
    <div class="imageContainer" :style="[theBackground, theDimensions]">
      <slot/>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'BackgroundImage',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      backgroundImage: {
        type: String,
        default: ''
      },
      backgroundPosition: {
        type: String,
        default: 'center center'
      },
      minHeight: {
        type: String,
        default: ''
      },
      maxHeight: {
        type: String,
        default: ''
      },
      backgroundSize: {
        type: String,
        defaults: 'contain'
      }
    },
    computed: {
      theBackground: function () {
        let theStyle = {
          backgroundPosition: this.backgroundPosition,
          backgroundImage: `url('${this.backgroundImage}')`
        }
        return theStyle
      },
      theDimensions: function () {
        let theStyle = {
          backgroundSize: this.backgroundSize
        }
        if (this.minHeight !== '') {
          theStyle['minHeight'] = this.minHeight
        }
        if (this.minWidth !== '') {
          theStyle['minWidth'] = this.minWidth
        }
        return theStyle
      }
    },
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
  .BackgroundImageComponent {
    .imageContainer {
      background-size: cover;
    }
  }
</style>
