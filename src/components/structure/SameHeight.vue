<template>
    <div class="SameHeightComponent" ref="sameheight" :style="compStyle">
        <slot/>
    </div>
</template>

<script>
    export default {
        name: 'SameHeight',
        components: {},
        props: {
            // https://vuejs.org/v2/guide/components.html#Prop-Validation
            // propname: String
            groupKey: {
                type: String,
                default: 'sameHeight'
            }
        },
        computed: {
            compStyle: function () {
                let style = {}
                if (this.height > 0) {
                    style['height'] = `${this.height}px`
                }
                return style
            }
        },
        watch: {},
        data: function () {
            return {
                height: 0
            }
        },
        methods: {
            dispatchHeight () {
                this.height = this.$refs.sameheight.offsetHeight
                let event = new CustomEvent('sameheight', {
                    detail: {
                        groupKey: this.groupKey,
                        height: this.height
                    }
                })
                window.dispatchEvent(event)
            }
        },
        created () {
            let _this = this
            window.addEventListener('sameheight', (e) => {
                console.log(`sameheight ${e.detail.height}`)
                if (e.detail.groupKey === _this.groupKey) {
                    if (e.detail.height > _this.height) {
                        _this.height = e.detail.height
                    }
                }
            })
        },
        mounted () {
            this.$nextTick(function () {
                this.dispatchHeight()
            })
            window.addEventListener('resize', (e) => {
                this.dispatchHeight()
            })
        }
    }
</script>

<style scoped>
    .SameHeightComponent {
        width: 100%;
    }
</style>
