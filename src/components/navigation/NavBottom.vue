<template>
    <div class="NavBottomComponent">
        <v-bottom-nav app
                      :active.sync="bottomNav"
                      :value="true"
                      fixed
                      class="primary--text"
        >
            <v-btn @click="$router.push('/')"
                   value="promotions"
                   class="primary--text">
                <span>Greeting</span>
                <v-icon>stars</v-icon>
            </v-btn>
            <!--
            <v-btn
                    @click="$router.push('contribution')"
                    class="primary--text"
                    value="contribution">
                <span>Contribution</span>
                <v-icon>trending_up</v-icon>
            </v-btn>
            -->
            <v-btn
                    @click="$router.push('about')"
                    class="primary--text"
                    value="menu">
                <span>About Me</span>
                <v-icon>face</v-icon>
            </v-btn>
            <v-btn
                    @click="$router.push('portfolio')"
                    class="primary--text"
                    value="portfolio">
                <span>Work</span>
                <v-icon>work_outline</v-icon>
            </v-btn>
        </v-bottom-nav>
    </div>
</template>

<script>
    import { mapGetters } from 'vuex'

    export default {
        name: 'NavBottom',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
        },
        computed: {
            ...mapGetters('user', [
                'isLoggedIn'
            ]),
            ...mapGetters('menu', [
                'isLoaded'
            ])
        },
        watch: {},
        data: function () {
            return {
                bottomNav: 'promotions'
            }
        },
        methods: {},
        created () {
        },
        mounted () {
        }
    }
</script>

<style scoped>
    .NavBottomComponent {
    }
</style>
