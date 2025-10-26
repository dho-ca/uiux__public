<template>
    <div class="TwoColumnComponent">
        <wrapper-responsive-center>
            <v-layout class="wrap">
                <v-flex class="xs12 md6">
                    <slot name="left"/>
                </v-flex>
                <v-flex class="xs12 md6">
                    <slot name="right"/>
                </v-flex>
            </v-layout>
        </wrapper-responsive-center>
    </div>
</template>

<script>
    import WrapperResponsiveCenter from './WrapperResponsiveCenter'

    export default {
        name: 'TwoColumn',
        components: { WrapperResponsiveCenter },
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
    .TwoColumnComponent {
    }
</style>
