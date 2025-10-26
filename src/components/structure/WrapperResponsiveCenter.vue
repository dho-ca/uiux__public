<template>
    <div class="WrapperResponsiveCenterComponent">
        <v-layout class="justify-center align-center pa-2">
            <v-flex class="xs12 sm10 md8 lg6">
                <slot></slot>
            </v-flex>
        </v-layout>
    </div>
</template>

<script>
    export default {
        name: 'WrapperResponsiveCenter',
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
    .WrapperResponsiveCenterComponent {
    }
</style>
