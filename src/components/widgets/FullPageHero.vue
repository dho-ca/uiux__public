<template>
  <div class="FullPageHeroComponent">
    <background-image bottom :background-image="image" background-position="bottom right" :min-height="getHeight">
      <div>
        <div class="title-box-wrapper" :style="[wrapperStyle]">
          <div class="title-box" :style="[titleBoxStyle]">
            <div class="title">
              <h1 class="dh-font-primary" :class="[textColor]" :style="[titleFontStyle]">
                <slot name="title"/>
              </h1>
            </div>
            <div class="subtitle" :class="[textColor]" :style="[subtitleFontStyle]">
              <slot name="subtitle"/>
            </div>
          </div>
        </div>
      </div>
    </background-image>
    <div class="pb-5"></div>
  </div>
</template>

<script>
  import BackgroundImage from '../structure/BackgroundImage'

  export default {
    name: 'FullPageHero',
    components: { BackgroundImage },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      image: {
        type: String,
        default: ''
      },
      height: {
        type: String,
        default: '80vh'
      },
      textColor: {
        type: String,
        default: 'black--text'
      }
    },
    computed: {
      wrapperStyle: function () {
        switch (this.$vuetify.breakpoint.name) {
          case 'xl':
            return {
              paddingTop: '30vh'
            }
          case 'lg':
            return {
              paddingTop: '30vh'
            }
          case 'md':
            return {
              paddingTop: '20vh'
            }
          case 'sm':
            return {
              paddingTop: '20vh'
            }
          case 'xs':
            return {
              paddingTop: '10vh'
            }
          default:
            return {
              paddingTop: '30vh'
            }
        }
      },
      titleBoxStyle: function () {
        switch (this.$vuetify.breakpoint.name) {
          case 'xs':
            return {
              maxWidth: '60vw'
            }
          case 'sm':
            return {
              maxWidth: '60vw'
            }
          case 'md':
            return {
              maxWidth: '70vw'
            }
          case 'lg':
            return {
              maxWidth: '75vw'
            }
          case 'xl':
            return {
              maxWidth: '75vw'
            }
          default:
            return {}
        }
      },
      titleFontStyle: function () {
        let fontSize = 40
        let lineHeight = 40
        switch (this.$vuetify.breakpoint.name) {
          case 'xs':
            fontSize = 30
            lineHeight = 30
            break
          case 'sm':
            fontSize = 40
            lineHeight = 40
            break
          case 'md':
            fontSize = 60
            lineHeight = 60
            break
          case 'lg':
            fontSize = 70
            lineHeight = 70
            break
          case 'xl':
            fontSize = 70
            lineHeight = 70
            break
        }
        return {
          fontSize: `${fontSize}px`,
          lineHeight: `${lineHeight}px`
        }
      },
      subtitleFontStyle: function () {
        let fontSize = 40
        let lineHeight = 40
        switch (this.$vuetify.breakpoint.name) {
          case 'xs':
            fontSize = 18
            lineHeight = 18
            break
          case 'sm':
            fontSize = 20
            lineHeight = 20
            break
          case 'md':
            fontSize = 22
            lineHeight = 22
            break
          case 'lg':
            fontSize = 26
            lineHeight = 26
            break
          case 'xl':
            fontSize = 26
            lineHeight = 26
            break
        }
        return {
          fontSize: `${fontSize}px`,
          lineHeight: `${lineHeight}px`
        }
      },
      getHeight: function () {
        // let height = this.height
        switch (this.$vuetify.breakpoint.name) {
          case 'xs':
            return '70vh'
          case 'sm':
            return '70vh'
          case 'md':
            return '70vh'
          case 'lg':
            return '80vh'
          case 'xl':
            return '85vh'
          default:
            return '80vh'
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
  @import "../../assets/styles/variables.pcss";

  .FullPageHeroComponent {
    /*height: 100vh;*/
    /*width: 100vw;*/

    /*display: flex;*/
    /*flex-direction: column;*/
    /*align-items: flex-end;*/

    .title-box-wrapper {
      display: block;
      /*padding-top: calc(30vh);*/
      padding-top: 30vh;
      text-align: left;
      /*margin-left: 50vw;*/
      /*margin-right: calc(0.1 * 100vw);*/
      /*filter: drop-shadow(2px 2px 15px #666666);*/

      .title-box {
        display: inline-flex;
        flex-direction: column;
        align-items: flex-start;
        padding: var(--sp-5) var(--sp-15) var(--sp-5) var(--sp-5);
        /*clip-path: polygon(0 0, calc(100% - 40px) 0, 100% 50%, calc(100% - 40px) 100%, 0 100%);*/
        /*background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 100%);*/
        /*border-radius: 50px 0 0 50px;*/
        @media screen and (min-width: var(--xs)) {
          max-width: 60vw;
        }
        @media screen and (max-width: var(--sm)) {
          max-width: 60vw;
        }
        @media screen and (max-width: var(--md)) {
          max-width: 70vw;
        }
        @media screen and (max-width: var(--lg)) {
          max-width: 75vw;
        }
        @media screen and (min-width: var(--lg)) {
          max-width: 75vw;
        }

        .title {
          color: white;
          text-shadow: 2px 2px 6px #aaaaaa;
          line-height: 40px;
        }

        .subtitle {
          padding-top: var(--sp-2);
          color: white;
          text-shadow: 1px 1px 6px #aaaaaa;
        }
      }
    }

    /*background-color: darkkhaki;*/
  }
</style>
