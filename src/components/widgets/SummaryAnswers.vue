<template>
  <div class="SummaryAnswersComponent white--text">
    <v-container>
      <v-layout wrap>
        <v-flex v-for="(q, key) in $store.state.game.questions"
                :key="key"

                class="xs12 pb-5">
          <v-card v-if="key !== 'home'" class="elevation-10 transparent pa-2 mx-sm-0">
            <v-card-text>
              <div class="medal">
                <coin-awarded :route="key" :height="40" :coin="q.medal"/>
              </div>
              <p class="white--text dh-font-body dh-font-size-body my-0 ml-12">{{ q.options[q.correctAnswer].s |
                heDanI }}</p>
            </v-card-text>
          </v-card>

        </v-flex>
      </v-layout>
    </v-container>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import CoinAwarded from '../coins/CoinAwarded'

  export default {
    name: 'SummaryAnswers',
    components: { CoinAwarded },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {
      ...mapGetters('game', [
        'questions'
      ])
    },
    filters: {
      heDanI: function (v) {
        return v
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
  .SummaryAnswersComponent {
    .medal {
      width: 48px;
      height: 48px;
      float: left;
    }
  }
</style>
