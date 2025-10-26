import Vue from 'vue'
import CoinAwarded from '../assets/coins/coin-awarded.svg'
import CoinSpaceFighter from '../assets/coins/coin-space-fighter.svg'
import CoinEducation from '../assets/coins/coin-education.svg'
import CoinProject from '../assets/coins/coin-project.svg'
import { questions } from '../assets/questions'

const game = {
  namespaced: true,
  state: {
    questions: {
      'home': {
        question: 'How will my passion for product design help you?',
        options: [
          {
            a: 'He enjoyed sports.',
            s: 'While Dan does enjoy martial arts, he also enjoyed designing martial arts weapons as much as the art himself.'
          },
          {
            a: 'He enjoyed designing things.',
            s: 'Dan enjoyed combining everything he learned in life to be greater than the sum of its parts in a way that was easily used.'
          },
          {
            a: 'He enjoyed learning about trigonometry and psychology.',
            s: 'When the teachers were lecturing, Dan was daydreaming about how he could solve real world problems with the knowledge imparted to him.'
          }

        ],
        correctAnswer: 1,
        userAnswer: -2,
        medalName: 'Onboarding Medal',
        medal: CoinAwarded,
        next: 'origin'
      },
      'origin': {
        question: 'What added value does Dan bring as a designer?',
        options: [
          {
            a: 'He enjoyed sports.',
            s: 'While Dan does enjoy martial arts, he also enjoyed designing martial arts weapons as much as the art himself.'
          },
          {
            a: 'He can code.',
            s: 'While designing products is Dan\'s passion in life, Dan also learned to code since he was 12. This coding experience allows him to communicate well with the engineers.'
          },
          {
            a: 'He enjoyed learning about trigonometry and psychology.',
            s: 'When the teachers were lecturing, Dan was daydreaming about how he could solve real world problems with the knowledge imparted to him.'
          }

        ],
        correctAnswer: 1,
        userAnswer: -2,
        medalName: 'Intro Medal',
        medal: CoinSpaceFighter,
        next: 'projects'
      },
      'projects': {
        question: 'What project does Dan like the most?',
        options: [
          {
            a: 'He loves to design pretty stuff!',
            s: 'While Dan designs aesthetically pleasing products, a great UX needs more than to just look pretty.'
          },
          {
            a: 'He can empathize with users and champion their needs.',
            s: 'Being able to empathize with users and champion their needs helps him to create useful products.'
          },
          {
            a: 'Military warship situational awareness display.',
            s: 'Command and control projects are Dan\'s favourite projects because they challenge Dan to design an experience such that the right information and options for a course of action is always available to the user.'
          }

        ],
        correctAnswer: 2,
        userAnswer: -2,
        medalName: 'Intro Medal',
        medal: CoinProject,
        next: 'education'
      },
      'education': {
        question: 'What contributes most to Dan\'s knowledge?',
        options: [
          {
            a: 'He loves to design pretty stuff!',
            s: 'While Dan designs aesthetically pleasing products, a great UX needs more than to just look pretty.'
          },
          {
            a: 'He can empathize with users and champion their needs.',
            s: 'Being able to empathize with users and champion their needs helps him to create useful products.'
          },
          {
            a: 'Military warship situational awareness display.',
            s: 'Command and control projects are Dan\'s favourite projects because they challenge Dan to design an experience such that the right information and options for a course of action is always available to the user.'
          }

        ],
        correctAnswer: 2,
        userAnswer: -2,
        medalName: 'Education Medal',
        medal: CoinEducation,
        next: 'congratulations'
      }
    },
    answers: {},
    showCoinList: false,
    questionsLoaded: false
  },
  getters: {
    questions (state) {
      return state.questions
    },
    question: (state) => (q) => {
      if (state.questions.hasOwnProperty(q)) {
        return state.questions[q]
      } else {
        throw 'No State'
      }
    },
    answer: (state) => (q) => {
      if (state.answers.hasOwnProperty(q)) {
        return state.answers[q]
      }
    },
    isCorrect: (state) => (q) => {
      let correctAnswer = state.questions[q].correctAnswer
      let userAnswer = state.answers[q]
      return userAnswer === correctAnswer
    },
    isWinAll: (state, getters) => {
      let keys = Object.keys(state.questions)
      let result = true
      keys.forEach((key) => {
        if (!getters.isCorrect(key))
          result = false
      })
      return result
    },
    isCoinListVisible: (state) => {
      return state.showCoinList
    },
    isQuestionsLoaded: (state) => {
      return state.questionsLoaded
    }
  },
  mutations: {
    userAnswer: (state, payload) => {
      let key = payload.key
      let ans = payload.answer
      Vue.set(state.answers, key, ans)
    },
    showCoinList: (state) => {
      state.showCoinList = true
    },
    resetAnswers: (state) => {
      state.showCoinList = false
      Vue.set(state, 'answers', {})
      // Object.keys(state.questions).forEach((key) => {
      //   Vue.set(state.questions[key], 'userAnswer', -2)
      // })
    },
    loadQuestions: (state, payload) => {
      Vue.set(state, 'questions', payload)
    },
    loadingQuestions: (state) => {
      state.questionsLoaded = false
    },
    loadedQuestions: (state) => {
      state.questionsLoaded = true
    }
  },
  actions: {
    answerQuestion: (context, payload) => {
      context.commit('userAnswer', payload)
    },
    showCoinList: (context) => {
      context.commit('showCoinList', true)
    },
    resetAnswers: (context) => {
      context.commit('loadQuestions', questions)
      context.commit('resetAnswers')
    },
    loadQuestions: (context) => {
      context.commit('loadingQuestions')
      context.commit('loadQuestions', questions)
      context.commit('loadedQuestions')
    }
  }
}
export { game }
