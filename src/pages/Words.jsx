import React, { useState, useEffect, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Trophy,
  ArrowRightLeft,
  Shuffle,
  BookOpen,
  Volume2,
  Keyboard,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

// Vocabulary data organized by sets
const VOCABULARY_SETS = {
  set1: {
    name: 'Essentials & Pronouns',
    words: [
      { jp: 'こんにちは', romaji: 'konnichiwa', en: 'hello' },
      { jp: 'さようなら', romaji: 'sayōnara', en: 'goodbye' },
      { jp: 'はい', romaji: 'hai', en: 'yes' },
      { jp: 'いいえ', romaji: 'iie', en: 'no' },
      { jp: 'ありがとう', romaji: 'arigatō', en: 'thank you' },
      { jp: 'すみません', romaji: 'sumimasen', en: 'excuse me / sorry' },
      { jp: 'おはよう', romaji: 'ohayō', en: 'good morning' },
      { jp: 'おやすみ', romaji: 'oyasumi', en: 'good night' },
      { jp: 'わたし', romaji: 'watashi', en: 'I / me' },
      { jp: 'あなた', romaji: 'anata', en: 'you' },
      { jp: 'かれ', romaji: 'kare', en: 'he' },
      { jp: 'かのじょ', romaji: 'kanojo', en: 'she' },
      { jp: 'これ', romaji: 'kore', en: 'this' },
      { jp: 'それ', romaji: 'sore', en: 'that' },
      { jp: 'あれ', romaji: 'are', en: 'that (over there)' },
      { jp: 'なに', romaji: 'nani', en: 'what' },
      { jp: 'どこ', romaji: 'doko', en: 'where' },
      { jp: 'いつ', romaji: 'itsu', en: 'when' },
      { jp: 'だれ', romaji: 'dare', en: 'who' },
      { jp: 'です', romaji: 'desu', en: 'to be (polite)' },
    ],
  },
  set2: {
    name: 'Numbers, Time & Days',
    words: [
      { jp: 'いち', romaji: 'ichi', en: 'one' },
      { jp: 'に', romaji: 'ni', en: 'two' },
      { jp: 'さん', romaji: 'san', en: 'three' },
      { jp: 'よん', romaji: 'yon', en: 'four' },
      { jp: 'ご', romaji: 'go', en: 'five' },
      { jp: 'ろく', romaji: 'roku', en: 'six' },
      { jp: 'なな', romaji: 'nana', en: 'seven' },
      { jp: 'はち', romaji: 'hachi', en: 'eight' },
      { jp: 'きゅう', romaji: 'kyū', en: 'nine' },
      { jp: 'じゅう', romaji: 'jū', en: 'ten' },
      { jp: 'じかん', romaji: 'jikan', en: 'hour / time' },
      { jp: 'いま', romaji: 'ima', en: 'now' },
      { jp: 'あさ', romaji: 'asa', en: 'morning' },
      { jp: 'ひる', romaji: 'hiru', en: 'noon' },
      { jp: 'よる', romaji: 'yoru', en: 'evening' },
      { jp: 'きょう', romaji: 'kyō', en: 'today' },
      { jp: 'あした', romaji: 'ashita', en: 'tomorrow' },
      { jp: 'きのう', romaji: 'kinō', en: 'yesterday' },
      { jp: 'なんじ', romaji: 'nanji', en: 'what time' },
    ],
  },
  set3: {
    name: 'Common Verbs',
    words: [
      { jp: 'いく', romaji: 'iku', en: 'to go' },
      { jp: 'くる', romaji: 'kuru', en: 'to come' },
      { jp: 'みる', romaji: 'miru', en: 'to see' },
      { jp: 'きく', romaji: 'kiku', en: 'to listen / ask' },
      { jp: 'はなす', romaji: 'hanasu', en: 'to speak' },
      { jp: 'たべる', romaji: 'taberu', en: 'to eat' },
      { jp: 'のむ', romaji: 'nomu', en: 'to drink' },
      { jp: 'する', romaji: 'suru', en: 'to do' },
      { jp: 'ある', romaji: 'aru', en: 'to be / exist (inanimate)' },
      { jp: 'いる', romaji: 'iru', en: 'to be / exist (living)' },
      { jp: 'ねる', romaji: 'neru', en: 'to sleep' },
      { jp: 'おきる', romaji: 'okiru', en: 'to wake up' },
      { jp: 'かう', romaji: 'kau', en: 'to buy' },
      { jp: 'うたう', romaji: 'utau', en: 'to sing' },
      { jp: 'よむ', romaji: 'yomu', en: 'to read' },
      { jp: 'かく', romaji: 'kaku', en: 'to write' },
      { jp: 'あう', romaji: 'au', en: 'to meet' },
      { jp: 'わかる', romaji: 'wakaru', en: 'to understand' },
      { jp: 'まつ', romaji: 'matsu', en: 'to wait' },
      { jp: 'はたらく', romaji: 'hataraku', en: 'to work' },
    ],
  },
  set4: {
    name: 'Nouns & Adjectives',
    words: [
      { jp: 'ねこ', romaji: 'neko', en: 'cat' },
      { jp: 'いぬ', romaji: 'inu', en: 'dog' },
      { jp: 'みず', romaji: 'mizu', en: 'water' },
      { jp: 'ごはん', romaji: 'gohan', en: 'rice / meal' },
      { jp: 'くるま', romaji: 'kuruma', en: 'car' },
      { jp: 'でんしゃ', romaji: 'densha', en: 'train' },
      { jp: 'いえ', romaji: 'ie', en: 'house' },
      { jp: 'がっこう', romaji: 'gakkō', en: 'school' },
      { jp: 'せんせい', romaji: 'sensei', en: 'teacher' },
      { jp: 'がくせい', romaji: 'gakusei', en: 'student' },
      { jp: 'ほん', romaji: 'hon', en: 'book' },
      { jp: 'えいが', romaji: 'eiga', en: 'movie' },
      { jp: 'おいしい', romaji: 'oishii', en: 'delicious' },
      { jp: 'たのしい', romaji: 'tanoshii', en: 'fun' },
      { jp: 'おおきい', romaji: 'ōkii', en: 'big' },
      { jp: 'ちいさい', romaji: 'chiisai', en: 'small' },
      { jp: 'あたらしい', romaji: 'atarashii', en: 'new' },
      { jp: 'ふるい', romaji: 'furui', en: 'old (thing)' },
      { jp: 'いい', romaji: 'ii', en: 'good' },
      { jp: 'わるい', romaji: 'warui', en: 'bad' },
    ],
  },
  set5: {
    name: 'Simple Phrases',
    words: [
      { jp: 'おなまえは？', romaji: 'onamae wa?', en: "What's your name?" },
      { jp: 'わたしのなまえは〜です', romaji: 'watashi no namae wa ~ desu', en: 'My name is ~' },
      { jp: 'おげんきですか？', romaji: 'ogenki desu ka?', en: 'How are you?' },
      { jp: 'げんきです', romaji: 'genki desu', en: "I'm fine" },
      { jp: 'どこですか？', romaji: 'doko desu ka?', en: 'Where is it?' },
      { jp: 'いくらですか？', romaji: 'ikura desu ka?', en: 'How much is it?' },
      { jp: 'ください', romaji: 'kudasai', en: 'please / give me' },
      { jp: '〜をください', romaji: '~ o kudasai', en: "I'd like ~ please" },
      { jp: 'だいじょうぶです', romaji: 'daijōbu desu', en: "It's okay / I'm fine" },
      { jp: 'わかりません', romaji: 'wakarimasen', en: "I don't understand" },
      { jp: 'わかります', romaji: 'wakarimasu', en: 'I understand' },
      { jp: 'にほんご', romaji: 'nihongo', en: 'Japanese language' },
      { jp: 'えいご', romaji: 'eigo', en: 'English language' },
      { jp: 'にほん', romaji: 'nihon', en: 'Japan' },
      { jp: 'すきです', romaji: 'suki desu', en: 'I like it' },
      { jp: 'すごい', romaji: 'sugoi', en: 'amazing' },
      { jp: 'まってください', romaji: 'matte kudasai', en: 'please wait' },
      { jp: 'いきましょう', romaji: 'ikimashō', en: "let's go" },
      { jp: 'おねがいします', romaji: 'onegai shimasu', en: 'please (formal)' },
      { jp: 'よろしくおねがいします', romaji: 'yoroshiku onegai shimasu', en: 'nice to meet you' },
    ],
  },
}

export default function VocabularyGame() {
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [options, setOptions] = useState({ top: '', right: '', bottom: '', left: '' })
  const [correctPosition, setCorrectPosition] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [previewedOption, setPreviewedOption] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [mistakes, setMistakes] = useState([])
  const [score, setScore] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mode, setMode] = useState('jp-to-en')
  const [activeSets, setActiveSets] = useState(['set1'])
  const [currentDirection, setCurrentDirection] = useState('jp-to-en')
  const [usedWords, setUsedWords] = useState([])
  const [gameEnded, setGameEnded] = useState(false)

  const speakJapanese = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'ja-JP'
      utterance.rate = 0.8
      window.speechSynthesis.speak(utterance)
    }
  }, [])

  const getVocabularyPool = useCallback(() => {
    let pool = []
    activeSets.forEach((setId) => {
      if (VOCABULARY_SETS[setId]) {
        pool = [...pool, ...VOCABULARY_SETS[setId].words]
      }
    })
    return pool
  }, [activeSets])

  const generateQuestion = useCallback(() => {
    const pool = getVocabularyPool()
    const availableWords = pool.filter((word) => !usedWords.includes(word.jp))

    if (availableWords.length === 0) {
      setGameEnded(true)
      return
    }

    let direction = mode
    if (mode === 'random') {
      direction = Math.random() > 0.5 ? 'jp-to-en' : 'en-to-jp'
    }
    setCurrentDirection(direction)

    const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)]

    const distractors = []
    while (distractors.length < 3) {
      const distractor = pool[Math.floor(Math.random() * pool.length)]
      const distractorValue = direction === 'jp-to-en' ? distractor.en : distractor.jp
      const correctValue = direction === 'jp-to-en' ? randomWord.en : randomWord.jp

      if (distractorValue !== correctValue && !distractors.includes(distractorValue)) {
        distractors.push(distractorValue)
      }
    }

    const positions = ['top', 'right', 'bottom', 'left']
    const correctPos = positions[Math.floor(Math.random() * 4)]

    const allOptions = {}
    let distractorIndex = 0
    const correctAnswer = direction === 'jp-to-en' ? randomWord.en : randomWord.jp

    positions.forEach((pos) => {
      if (pos === correctPos) {
        allOptions[pos] = correctAnswer
      } else {
        allOptions[pos] = distractors[distractorIndex++]
      }
    })

    setCurrentQuestion({ ...randomWord, direction })
    setOptions(allOptions)
    setCorrectPosition(correctPos)
    setSelectedAnswer(null)
    setPreviewedOption(null)
    setFeedback(null)
    setUsedWords((prev) => [...prev, randomWord.jp])

    // Auto-play if Japanese is in center (jp-to-en mode)
    if (direction === 'jp-to-en') {
      setTimeout(() => speakJapanese(randomWord.jp), 200)
    }
  }, [mode, getVocabularyPool, speakJapanese, usedWords])

  useEffect(() => {
    if (!gameEnded && !currentQuestion) {
      generateQuestion()
    }
  }, [gameEnded, currentQuestion, generateQuestion])

  const handleAnswer = useCallback(
    (position) => {
      if (isTransitioning || feedback || gameEnded) return

      // EN-TO-JP MODE: Two-step process (listen then confirm)
      if (currentDirection === 'en-to-jp') {
        // If this is a different option than previewed, or first press
        if (previewedOption !== position) {
          setPreviewedOption(position)
          speakJapanese(options[position])
          return
        }

        // Second press of SAME key: submit answer
        setSelectedAnswer(position)
        const isCorrect = position === correctPosition

        if (isCorrect) {
          setFeedback('correct')
          setScore(score + 1)
          setTotalAnswered(totalAnswered + 1)

          setTimeout(() => {
            setIsTransitioning(true)
            setTimeout(() => {
              generateQuestion()
              setIsTransitioning(false)
            }, 100)
          }, 300)
        } else {
          setFeedback('wrong')
          setTotalAnswered(totalAnswered + 1)

          const mistake = {
            jp: currentQuestion.jp,
            romaji: currentQuestion.romaji,
            en: currentQuestion.en,
            direction: currentQuestion.direction,
            correctAnswer: options[correctPosition],
            userAnswer: options[position],
            timestamp: Date.now(),
          }
          setMistakes([mistake, ...mistakes])

          setTimeout(() => {
            setIsTransitioning(true)
            setTimeout(() => {
              generateQuestion()
              setIsTransitioning(false)
            }, 100)
          }, 800)
        }
        return
      }

      // JP-TO-EN MODE: One-step process
      setSelectedAnswer(position)
      const isCorrect = position === correctPosition

      if (isCorrect) {
        setFeedback('correct')
        setScore(score + 1)
        setTotalAnswered(totalAnswered + 1)

        setTimeout(() => {
          setIsTransitioning(true)
          setTimeout(() => {
            generateQuestion()
            setIsTransitioning(false)
          }, 100)
        }, 300)
      } else {
        setFeedback('wrong')
        setTotalAnswered(totalAnswered + 1)

        const mistake = {
          jp: currentQuestion.jp,
          romaji: currentQuestion.romaji,
          en: currentQuestion.en,
          direction: currentQuestion.direction,
          correctAnswer: options[correctPosition],
          userAnswer: options[position],
          timestamp: Date.now(),
        }
        setMistakes([mistake, ...mistakes])

        setTimeout(() => {
          setIsTransitioning(true)
          setTimeout(() => {
            generateQuestion()
            setIsTransitioning(false)
          }, 100)
        }, 800)
      }
    },
    [
      correctPosition,
      feedback,
      isTransitioning,
      currentQuestion,
      options,
      score,
      totalAnswered,
      mistakes,
      generateQuestion,
      currentDirection,
      previewedOption,
      speakJapanese,
      gameEnded,
    ]
  )

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (isTransitioning || feedback || gameEnded) return

      // Space to replay audio
      if (e.code === 'Space') {
        e.preventDefault()
        if (currentQuestion) {
          if (currentDirection === 'en-to-jp' && previewedOption) {
            speakJapanese(options[previewedOption])
          } else {
            speakJapanese(currentQuestion.jp)
          }
        }
        return
      }

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault()
          handleAnswer('top')
          break
        case 'ArrowRight':
          e.preventDefault()
          handleAnswer('right')
          break
        case 'ArrowDown':
          e.preventDefault()
          handleAnswer('bottom')
          break
        case 'ArrowLeft':
          e.preventDefault()
          handleAnswer('left')
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [
    handleAnswer,
    isTransitioning,
    feedback,
    currentQuestion,
    speakJapanese,
    currentDirection,
    previewedOption,
    options,
    gameEnded,
  ])

  const resetGame = () => {
    setScore(0)
    setTotalAnswered(0)
    setMistakes([])
    setUsedWords([])
    setGameEnded(false)
    setCurrentQuestion(null)
  }

  const cycleMode = () => {
    const modes = ['jp-to-en', 'en-to-jp', 'random']
    const currentIndex = modes.indexOf(mode)
    const nextMode = modes[(currentIndex + 1) % modes.length]
    setMode(nextMode)
    if (nextMode !== 'random') {
      setCurrentDirection(nextMode)
    }
    setUsedWords([])
    setGameEnded(false)
    setCurrentQuestion(null)
  }

  const toggleSet = (setId) => {
    if (activeSets.includes(setId)) {
      if (activeSets.length > 1) {
        setActiveSets(activeSets.filter((s) => s !== setId))
      }
    } else {
      setActiveSets([...activeSets, setId])
    }
  }

  const getModeLabel = () => {
    if (mode === 'jp-to-en') return 'あ ⟵ A'
    if (mode === 'en-to-jp') return 'あ ⟶ A'
    return 'あ ⟷ A'
  }

  const getTotalWords = () => {
    return getVocabularyPool().length
  }

  const getButtonClass = (position) => {
    const baseClass = 'relative group transition-all duration-200 transform hover:scale-105'

    // Show preview state in EN-TO-JP mode
    if (currentDirection === 'en-to-jp' && previewedOption === position && !selectedAnswer) {
      return `${baseClass} bg-gradient-to-br from-blue-400 to-blue-500 text-white shadow-xl scale-105`
    }

    if (selectedAnswer === position) {
      if (feedback === 'correct') {
        return `${baseClass} bg-gradient-to-br from-green-400 to-green-500 text-white shadow-xl scale-105`
      } else if (feedback === 'wrong') {
        return `${baseClass} bg-gradient-to-br from-red-400 to-red-500 text-white shadow-xl scale-95`
      }
    }

    if (feedback === 'wrong' && position === correctPosition) {
      return `${baseClass} bg-gradient-to-br from-green-400 to-green-500 text-white shadow-xl`
    }

    return `${baseClass} bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 border-2 border-gray-200 hover:border-blue-300`
  }

  const setColors = {
    set1: {
      active: 'bg-blue-600 hover:bg-blue-700',
      inactive: 'border-2 border-blue-300 hover:bg-blue-50 text-blue-700',
    },
    set2: {
      active: 'bg-purple-600 hover:bg-purple-700',
      inactive: 'border-2 border-purple-300 hover:bg-purple-50 text-purple-700',
    },
    set3: {
      active: 'bg-emerald-600 hover:bg-emerald-700',
      inactive: 'border-2 border-emerald-300 hover:bg-emerald-50 text-emerald-700',
    },
    set4: {
      active: 'bg-orange-600 hover:bg-orange-700',
      inactive: 'border-2 border-orange-300 hover:bg-orange-50 text-orange-700',
    },
    set5: {
      active: 'bg-pink-600 hover:bg-pink-700',
      inactive: 'border-2 border-pink-300 hover:bg-pink-50 text-pink-700',
    },
  }

  if (gameEnded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-2xl w-full p-12 text-center bg-white/80 backdrop-blur-sm border-2 border-blue-200">
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
              Practice Complete!
            </h2>
            <p className="text-gray-600 text-lg mb-2">
              Youve completed all {getTotalWords()} words
            </p>
            <div className="flex items-center justify-center gap-8 my-8">
              <div>
                <p className="text-5xl font-bold text-blue-600">{score}</p>
                <p className="text-sm text-gray-500">Correct</p>
              </div>
              <div className="text-4xl text-gray-300">/</div>
              <div>
                <p className="text-5xl font-bold text-gray-400">{totalAnswered}</p>
                <p className="text-sm text-gray-500">Total</p>
              </div>
            </div>
            <p className="text-2xl font-semibold text-gray-700 mb-8">
              {totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0}% Accuracy
            </p>
          </div>
          <Button
            onClick={resetGame}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-6 text-lg"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Start New Round
          </Button>
        </Card>
      </div>
    )
  }

  if (!currentQuestion) return null

  const centerDisplay = currentDirection === 'jp-to-en' ? currentQuestion.jp : currentQuestion.en

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              単語 Vocabulary
            </h1>
            <p className="text-gray-600">
              {usedWords.length} / {getTotalWords()} words
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Card className="px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-blue-100">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{score}</p>
                  <p className="text-xs text-gray-500">out of {totalAnswered}</p>
                </div>
              </div>
            </Card>

            <Button
              onClick={resetGame}
              variant="outline"
              className="border-2 border-blue-200 hover:bg-blue-50"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        {/* Keyboard Instructions */}
        <Card className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200">
          <div className="flex items-start gap-3">
            <Keyboard className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Keyboard Controls</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white font-mono">
                    ↑ ↓ ← →
                  </Badge>
                  <span>
                    {currentDirection === 'jp-to-en'
                      ? 'Select answer'
                      : '1st press: Listen • 2nd press: Answer'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white font-mono">
                    Space
                  </Badge>
                  <span className="flex items-center gap-1">
                    <Volume2 className="w-3 h-3" />
                    Replay audio
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-600 mt-2">
                {currentDirection === 'jp-to-en'
                  ? '🔊 Japanese audio auto-plays when word appears'
                  : '🔊 Press arrow keys to hear options, press same key again to answer'}
              </div>
            </div>
          </div>
        </Card>

        <TooltipProvider>
          <div className="space-y-3 mb-8">
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={cycleMode}
                variant="outline"
                className="border-2 border-cyan-200 hover:bg-cyan-50 flex items-center gap-2"
              >
                {mode === 'random' ? (
                  <Shuffle className="w-4 h-4" />
                ) : (
                  <ArrowRightLeft className="w-4 h-4" />
                )}
                <span className="font-mono text-lg">{getModeLabel()}</span>
              </Button>

              <Button
                onClick={() => currentQuestion && speakJapanese(currentQuestion.jp)}
                variant="outline"
                className="border-2 border-blue-200 hover:bg-blue-50 flex items-center gap-2"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline">Play Audio</span>
              </Button>
            </div>

            <div className="flex gap-2 flex-wrap">
              {Object.entries(VOCABULARY_SETS).map(([setId, setData]) => (
                <Tooltip key={setId}>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => toggleSet(setId)}
                      variant={activeSets.includes(setId) ? 'default' : 'outline'}
                      className={
                        activeSets.includes(setId)
                          ? `${setColors[setId].active} text-white`
                          : setColors[setId].inactive
                      }
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      {setData.name}
                      <Badge
                        variant="secondary"
                        className={
                          activeSets.includes(setId)
                            ? 'ml-2 bg-white/20 text-white'
                            : `ml-2 bg-${
                                setId === 'set1'
                                  ? 'blue'
                                  : setId === 'set2'
                                  ? 'purple'
                                  : setId === 'set3'
                                  ? 'emerald'
                                  : setId === 'set4'
                                  ? 'orange'
                                  : 'pink'
                              }-100`
                        }
                      >
                        {setData.words.length}
                      </Badge>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{setData.words.length} words in this set</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </TooltipProvider>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentQuestion.jp}-${currentDirection}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="relative w-full max-w-2xl mx-auto mb-12"
          >
            <div className="grid grid-cols-3 grid-rows-3 gap-2 aspect-square">
              <div className="col-start-2 flex items-end justify-center">
                <button
                  onClick={() => handleAnswer('top')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'top'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowUp className="w-5 h-5 mb-1 opacity-50" />
                  {currentDirection === 'en-to-jp' ? (
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-semibold text-center leading-tight">
                        {options.top}
                      </span>
                      <span className="text-xs opacity-70 text-center leading-tight">
                        {getVocabularyPool().find((w) => w.jp === options.top)?.romaji || ''}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-center leading-tight">
                      {options.top}
                    </span>
                  )}
                </button>
              </div>

              <div className="row-start-2 flex items-center justify-end">
                <button
                  onClick={() => handleAnswer('left')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'left'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowLeft className="w-5 h-5 mb-1 opacity-50" />
                  {currentDirection === 'en-to-jp' ? (
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-semibold text-center leading-tight">
                        {options.left}
                      </span>
                      <span className="text-xs opacity-70 text-center leading-tight">
                        {getVocabularyPool().find((w) => w.jp === options.left)?.romaji || ''}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-center leading-tight">
                      {options.left}
                    </span>
                  )}
                </button>
              </div>

              <div className="row-start-2 col-start-2 flex items-center justify-center">
                <motion.div
                  animate={feedback === 'correct' ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 0.25 }}
                  className={`w-32 h-32 rounded-3xl flex flex-col items-center justify-center shadow-2xl p-4 ${
                    feedback === 'correct'
                      ? 'bg-gradient-to-br from-green-400 to-green-500'
                      : feedback === 'wrong'
                      ? 'bg-gradient-to-br from-red-400 to-red-500'
                      : 'bg-gradient-to-br from-blue-500 to-cyan-600'
                  }`}
                >
                  {currentDirection === 'jp-to-en' ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg font-bold text-white text-center leading-tight">
                        {currentQuestion.jp}
                      </span>
                      <span className="text-xs font-medium text-white/80 text-center">
                        {currentQuestion.romaji}
                      </span>
                    </div>
                  ) : (
                    <span className="text-lg font-bold text-white text-center leading-tight">
                      {centerDisplay}
                    </span>
                  )}
                </motion.div>
              </div>

              <div className="row-start-2 col-start-3 flex items-center justify-start">
                <button
                  onClick={() => handleAnswer('right')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'right'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowRight className="w-5 h-5 mb-1 opacity-50" />
                  {currentDirection === 'en-to-jp' ? (
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-semibold text-center leading-tight">
                        {options.right}
                      </span>
                      <span className="text-xs opacity-70 text-center leading-tight">
                        {getVocabularyPool().find((w) => w.jp === options.right)?.romaji || ''}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-center leading-tight">
                      {options.right}
                    </span>
                  )}
                </button>
              </div>

              <div className="row-start-3 col-start-2 flex items-start justify-center">
                <button
                  onClick={() => handleAnswer('bottom')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'bottom'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowDown className="w-5 h-5 mb-1 opacity-50" />
                  {currentDirection === 'en-to-jp' ? (
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-semibold text-center leading-tight">
                        {options.bottom}
                      </span>
                      <span className="text-xs opacity-70 text-center leading-tight">
                        {getVocabularyPool().find((w) => w.jp === options.bottom)?.romaji || ''}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-center leading-tight">
                      {options.bottom}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {mistakes.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Past Mistakes</h2>
              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 px-4 py-2">
                {mistakes.length} mistake{mistakes.length !== 1 ? 's' : ''}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {mistakes.map((mistake, index) => (
                  <motion.div
                    key={mistake.timestamp}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 border-red-100 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{mistake.jp}</div>
                          <div className="text-sm text-gray-600 mb-2">{mistake.romaji}</div>
                          <Badge variant="outline" className="text-xs">
                            {mistake.direction === 'jp-to-en' ? 'JP→EN' : 'EN→JP'}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">You answered:</span>
                          <span className="font-semibold text-red-600">{mistake.userAnswer}</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Correct answer:</span>
                          <span className="font-semibold text-green-600">
                            {mistake.correctAnswer}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-gray-200">
                          <span className="text-xs text-gray-500">Translation: </span>
                          <span className="text-sm font-medium text-gray-700">{mistake.en}</span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
