<template>
    <div class="TitleViewComponent py-3 flex align-center ma-auto fill-height justify-center align-center" :class="alignClass">
        <div>
            <h3 :class="[displayClass.heading,headingColor,textAlignClass]" class="text-capitalize primary--text">
                <slot name="heading"/>
            </h3>
            <p :class="[displayClass.subheading,subheadingColor,textAlignClass]"
               class="font-weight-light secondary--text">
                <slot name="subheading"/>
            </p>
        </div>
    </div>
</template>

<script>
    export default {
        name: 'TitleView',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
            align: {
                type: String,
                default: 'center'
            },
            headingColor: {
                type: String,
                default: 'primary--text'
            },
            subheadingColor: {
                type: String,
                default: 'secondary--text'
            }
        },
        computed: {
            displayClass: function () {
                let displaySize = {
                    heading: {
                        'display-3': this.$vuetify.breakpoint.mdAndUp,
                        'display-2': this.$vuetify.breakpoint.smAndDown
                    },
                    subheading: {
                        'display-1': this.$vuetify.breakpoint.mdAndUp,
                        'title': this.$vuetify.breakpoint.smAndDown
                    }
                }
                return displaySize
            },
            textAlignClass: function () {
                return `text-xs-${this.align}`
            },
            alignClass: function () {
                let flexPosition = ''
                switch (this.align) {
                    case 'left' :
                        flexPosition = 'justify-start'
                        break
                    case 'right':
                        flexPosition = 'justify-end'
                        break
                    default:
                        flexPosition = 'justify-center'
                        break
                }
                return [`${flexPosition}`]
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
    .TitleViewComponent {
    }
</style>
