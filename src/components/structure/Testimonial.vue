<template>
    <div class="TestimonialComponent">
        <v-layout>
            <v-card :class="cardClass" class="tw-w-full uneven-rounded">
                <v-card-text class="white--text id3-body-bigger">
                    <slot></slot>
                    <div class="tw-w-full tw-text-right" style="font-size: 0.7em; font-weight: bold">
                        <img v-if="image !== ''" :src="image" class="px-1"
                             style="float:right; width: 50px; height: auto"/>
                        {{ author }}<br/>{{ organization }}
                    </div>
                </v-card-text>
            </v-card>
        </v-layout>
    </div>
</template>

<script>
    export default {
        name: 'Testimonial',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
            image: {
                type: String,
                default: ''
            },
            testimonial: {
                type: String,
                default: ''
            },
            author: {
                type: String,
                default: 'Unknown'
            },
            organization: {
                type: String,
                default: 'Unknown'
            },
            color: {
                type: String,
                default: 'tertiary'
            }
        },
        computed: {
            cardClass: function () {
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

<style>
    .TestimonialComponent {
        p {
            margin-bottom: var(--sp-3);
        }
        .uneven-rounded{
            border-radius: 2px 20px 2px 20px;
        }
    }
</style>
