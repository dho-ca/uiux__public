<template>
    <div class="SubBlurbComponent">
        <v-flex class="xs12 py-3 id3-body-bigger black--text">
            <div :class="blurbClass" class="tw-w-full">
                <slot/>
            </div>
        </v-flex>
    </div>
</template>

<script>
    export default {
        name: 'SubBlurb',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
            color: {
                type: String,
                default: ''
            }
        },
        computed: {
            blurbClass: function () {
                let theClass = [this.color]
                return theClass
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
    .SubBlurbComponent {
    }
</style>
