import CoinAwarded from './coins/coin-awarded.svg'
import CoinHeart from './coins/coin-heart.svg'
import CoinSimplify from './coins/coin-simplify.svg'
import CoinCode from './coins/coin-code.svg'
// import CoinWriting from './coins/coin-writing.svg'
// import CoinUser from './coins/coin-ux.svg'
// import CoinBrain from './coins/coin-brain.svg'

let questions = {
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
    'simplify': {
        question: 'In which part of product design does Dan excel?',
        options: [
            {
                a: 'He loves to design pretty stuff!',
                s: 'While Dan designs aesthetically pleasing products, a great UX needs more than to just look pretty.'
            },
            {
                a: 'He loves developing the application.',
                s: 'While Dan can code, he loves interacting with people and their processes more.'
            },
            {
                a: 'He loves observing, understanding and optimizing processes.',
                s: 'Dan does enjoy observing understanding then optimizing and simplifying processes. If he did not work in UX, he would have loved to be a management consultant.'
            }
        ],
        correctAnswer: 2,
        userAnswer: -2,
        medalName: 'Intro Medal',
        medal: CoinSimplify,
        next: 'education'
    },
    // 'decide': {
    //   question: 'How can Dan contribute his writing skills to your UX Project?',
    //   options: [
    //     {
    //       a: 'He can create concise, intriguing copy to compliment the UX.',
    //       s: 'Dan’s journalism experience taught him to paint an image with words and he can use that, along with copywriting experience, to compliment the visual elements in a UX project.'
    //     },
    //     {
    //       a: 'He can write stories about your project.',
    //       s: 'Dan’s all up for writing stories and possibly contributing to your media team, but he can also apply his writing capability to the user experience.'
    //     }
    //   ],
    //   correctAnswer: 0,
    //   userAnswer: -2,
    //   medalName: 'Writing Medal',
    //   medal: CoinBrain
    // },
    'code': {
        question: 'What added value does Dan bring as a designer?',
        options: [
            {
                a: 'He designs cockpits.',
                s: 'While definitely an asset for one of his most fond work projects, there are other initiatives that Dan took that can help your project.'
            },
            {
                a: 'He can code.',
                s: 'Dan has experience as a software architect, designing software solutions and his coding experience, accumulated since he was 12, allows him to communicate well with your engineers.'
            },
            {
                a: 'He puts users first when designing products.',
                s: 'Dan champions the users needs when designing products, but considers this a basic requirement of a product designer, not an added value.'
            }
        ],
        correctAnswer: 1,
        userAnswer: -2,
        medalName: 'Coding Medal',
        medal: CoinCode
    },
    'personality': {
        question: 'How does Dan\'s personality fit into your organization?',
        options: [
            {
                a: 'Dan can represent the organization in combat.',
                s: 'While Dan will fight for the best of the organization he represents, he is happy using the pen (or keyboard) rather than sword.'
            },
            {
                a: 'Dan is deadline oriented and is as happy to mentor as he is to learn.',
                s: 'Dan loves to learn from others and mentor those who have less experience. He is also very deadline oriented having had to file stories and photographs on a strict deadline as a journalist.'
            }
        ],
        correctAnswer: 1,
        userAnswer: -2,
        medalName: 'Intro Medal',
        medal: CoinHeart,
        next: 'congratulations'
    }
}

export {questions}
