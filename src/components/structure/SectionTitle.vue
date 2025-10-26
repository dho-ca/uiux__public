<template>
    <v-flex xs12 class="SectionTitleComponent justify-center">
        <h3 class="text-xs-center text-capitalize id3-font-heading id3-font-size-section-title pa-3">
            <slot></slot>
        </h3>
    </v-flex>
</template>

<script>
    export default {
        name: 'SectionTitle',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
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

<style scoped>
    .SectionTitleComponent {
    }
</style>
