<template>
  <div ref="pageQuestion" class="PageQuestionComponent">
    <v-card v-if="isQuestionsLoaded" class="uneven-rounded elevation-10 ma-2 mx-sm-0">
      <v-card-title>
        <v-container>
          <v-layout>
            <v-flex>
              <h3 ref="cardTitle" class="dh-font-body">
                {{ question(route).question }}
              </h3>
            </v-flex>
          </v-layout>
        </v-container>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-layout wrap>
            <transition
              v-on:before-enter="tBeforeSummaryEnter"
              v-on:enter="tSummaryEnter"
              v-on:leave="tSummaryLeave">
              <v-flex v-if="radioGroup !== -1"
                      class="xs12 white--text pa-5 mb-5"
                      :class="{ 'green': this.isCorrect(this.route), 'red': !this.isCorrect(this.route) }">
                <v-layout>
                  <v-flex class="xs12">
                    <div v-if="isCorrect(route)" class="text-center">
                      <coin-awarded v-if="isCorrect(route)" :coin="question(route).medal"
                                    :height="56"
                      />
                    </div>
                    <p class="dh-font-size-body">
                      <span v-if="isCorrect(route)">CORRECT! </span>
                      {{ question(route).options[radioGroup].s }}
                      <span v-if="!isCorrect(route)">Please Try Again!</span>
                    </p>
                    <div v-if="isCorrect(route)" class="text-right">
                      <v-btn
                        text
                        color="white"
                        v-if="isNextAllowed(question(route).next)"
                        @click="nextClick(getNextRoute(route))">
                        Next >
                      </v-btn>
                    </div>
                  </v-flex>
                </v-layout>
              </v-flex>
            </transition>
            <v-flex
              class="xs12 white--text">
              <v-radio-group
                v-model="radioGroup"
                v-on:change="eChangeAnswer"
                class="white--text">
                <v-radio
                  v-for="(q, key) in question(route).options"
                  :key="key"
                  :value="key"
                  :label="q.a"
                ></v-radio>
              </v-radio-group>
            </v-flex>
          </v-layout>
        </v-container>
      </v-card-text>
      <v-card-actions>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
  import { mapGetters, mapActions } from 'vuex'
  import Velocity from 'velocity-animate'
  import CoinAwarded from '../coins/CoinAwarded'
  import { RoutingMixin } from '../../mixins/routing-mixin'

  export default {
    name: 'PageQuestion',
    components: { CoinAwarded },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      route: {
        type: String,
        default: ''
      },
      next: {
        type: String,
        default: 'home'
      }
    },
    computed: {
      ...mapGetters('game', [
        'question',
        'isCorrect',
        'isWinAll',
        'isQuestionsLoaded',
        'answer'
      ])
    },
    mixins: [
      RoutingMixin
    ],
    watch: {},
    data: function () {
      return {
        radioGroup: -1
      }
    },
    methods: {
      ...mapActions('game', ['answerQuestion']),
      nextClick (route) {
        this.$router.push({ name: route })
        this.$ga.event({
          eventCategory: 'question next click',
          eventAction: 'click',
          eventLabel: `to: ${route}`
          // eventValue: 101
        })
      },
      eChangeAnswer () {
        let self = this
        this.answerQuestion({ key: this.$route.name, answer: this.radioGroup })
        let rgAnswer = this.radioGroup
        this.radioGroup = -1
        this.$nextTick(() => {
          self.radioGroup = rgAnswer
          this.$nextTick(() => {
            setTimeout(() => {
              let el = self.$refs.cardTitle
              self.$scrollTo(el, { offset: -64, duration: 750, easing: 'easeIn' })
            }, 1000)
          })
        })
        // if (this.isCorrect(this.$route.name)) {
        //   this.$scrollTo(this.$refs.pageQuestion, { offset: -128 })
        // }

      },
      tBeforeSummaryEnter (el) {
        if (this.isCorrect(this.$route.name)) {
          Velocity(el, { opacity: 0, translateY: '50px' })
        } else {
          Velocity(el, { opacity: 0, translateY: '-50px' })
        }
      },
      tSummaryEnter (el, done) {
        Velocity(el, { opacity: 1, translateY: 0 }, { duration: 400, complete: done })
      },
      tSummaryLeave (el, done) {
        Velocity(el, { opacity: 0, translateY: '50px', translateX: '50px' }, { duration: 400, complete: done })
      },
      // eslint-disable-next-line
      tCoinBeforeEnter (el) {
      },
      // eslint-disable-next-line
      tCoinEnter (el, done) {

      },
      isNextAllowed (next) {
        if ((next !== 'congratulations')) {
          return true
        } else {
          if (this.isWinAll) {
            return true
          }
        }
        return false
      }
    },
    created () {
    },
    mounted () {
      this.radioGroup = this.isCorrect(this.$route.name) ? this.answer(this.$route.name) : -1
    }
  }
</script>

<style>
  .PageQuestionComponent {
    .uneven-rounded {
      border-radius: 2px 20px 2px 20px;
    }
  }
</style>
