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
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

// Complete Hiragana dataset
const HIRAGANA_DATA = [
  { char: 'あ', romaji: 'a' },
  { char: 'い', romaji: 'i' },
  { char: 'う', romaji: 'u' },
  { char: 'え', romaji: 'e' },
  { char: 'お', romaji: 'o' },
  { char: 'か', romaji: 'ka' },
  { char: 'き', romaji: 'ki' },
  { char: 'く', romaji: 'ku' },
  { char: 'け', romaji: 'ke' },
  { char: 'こ', romaji: 'ko' },
  { char: 'さ', romaji: 'sa' },
  { char: 'し', romaji: 'shi' },
  { char: 'す', romaji: 'su' },
  { char: 'せ', romaji: 'se' },
  { char: 'そ', romaji: 'so' },
  { char: 'た', romaji: 'ta' },
  { char: 'ち', romaji: 'chi' },
  { char: 'つ', romaji: 'tsu' },
  { char: 'て', romaji: 'te' },
  { char: 'と', romaji: 'to' },
  { char: 'な', romaji: 'na' },
  { char: 'に', romaji: 'ni' },
  { char: 'ぬ', romaji: 'nu' },
  { char: 'ね', romaji: 'ne' },
  { char: 'の', romaji: 'no' },
  { char: 'は', romaji: 'ha' },
  { char: 'ひ', romaji: 'hi' },
  { char: 'ふ', romaji: 'fu' },
  { char: 'へ', romaji: 'he' },
  { char: 'ほ', romaji: 'ho' },
  { char: 'ま', romaji: 'ma' },
  { char: 'み', romaji: 'mi' },
  { char: 'む', romaji: 'mu' },
  { char: 'め', romaji: 'me' },
  { char: 'も', romaji: 'mo' },
  { char: 'や', romaji: 'ya' },
  { char: 'ゆ', romaji: 'yu' },
  { char: 'よ', romaji: 'yo' },
  { char: 'ら', romaji: 'ra' },
  { char: 'り', romaji: 'ri' },
  { char: 'る', romaji: 'ru' },
  { char: 'れ', romaji: 're' },
  { char: 'ろ', romaji: 'ro' },
  { char: 'わ', romaji: 'wa' },
  { char: 'を', romaji: 'wo' },
  { char: 'ん', romaji: 'n' },
]

// Complete Katakana dataset
const KATAKANA_DATA = [
  { char: 'ア', romaji: 'a' },
  { char: 'イ', romaji: 'i' },
  { char: 'ウ', romaji: 'u' },
  { char: 'エ', romaji: 'e' },
  { char: 'オ', romaji: 'o' },
  { char: 'カ', romaji: 'ka' },
  { char: 'キ', romaji: 'ki' },
  { char: 'ク', romaji: 'ku' },
  { char: 'ケ', romaji: 'ke' },
  { char: 'コ', romaji: 'ko' },
  { char: 'サ', romaji: 'sa' },
  { char: 'シ', romaji: 'shi' },
  { char: 'ス', romaji: 'su' },
  { char: 'セ', romaji: 'se' },
  { char: 'ソ', romaji: 'so' },
  { char: 'タ', romaji: 'ta' },
  { char: 'チ', romaji: 'chi' },
  { char: 'ツ', romaji: 'tsu' },
  { char: 'テ', romaji: 'te' },
  { char: 'ト', romaji: 'to' },
  { char: 'ナ', romaji: 'na' },
  { char: 'ニ', romaji: 'ni' },
  { char: 'ヌ', romaji: 'nu' },
  { char: 'ネ', romaji: 'ne' },
  { char: 'ノ', romaji: 'no' },
  { char: 'ハ', romaji: 'ha' },
  { char: 'ヒ', romaji: 'hi' },
  { char: 'フ', romaji: 'fu' },
  { char: 'ヘ', romaji: 'he' },
  { char: 'ホ', romaji: 'ho' },
  { char: 'マ', romaji: 'ma' },
  { char: 'ミ', romaji: 'mi' },
  { char: 'ム', romaji: 'mu' },
  { char: 'メ', romaji: 'me' },
  { char: 'モ', romaji: 'mo' },
  { char: 'ヤ', romaji: 'ya' },
  { char: 'ユ', romaji: 'yu' },
  { char: 'ヨ', romaji: 'yo' },
  { char: 'ラ', romaji: 'ra' },
  { char: 'リ', romaji: 'ri' },
  { char: 'ル', romaji: 'ru' },
  { char: 'レ', romaji: 're' },
  { char: 'ロ', romaji: 'ro' },
  { char: 'ワ', romaji: 'wa' },
  { char: 'ヲ', romaji: 'wo' },
  { char: 'ン', romaji: 'n' },
]

// Dakuten and Handakuten - Hiragana
const HIRAGANA_VOICED = [
  { char: 'が', romaji: 'ga' },
  { char: 'ぎ', romaji: 'gi' },
  { char: 'ぐ', romaji: 'gu' },
  { char: 'げ', romaji: 'ge' },
  { char: 'ご', romaji: 'go' },
  { char: 'ざ', romaji: 'za' },
  { char: 'じ', romaji: 'ji' },
  { char: 'ず', romaji: 'zu' },
  { char: 'ぜ', romaji: 'ze' },
  { char: 'ぞ', romaji: 'zo' },
  { char: 'だ', romaji: 'da' },
  { char: 'ぢ', romaji: 'ji' },
  { char: 'づ', romaji: 'zu' },
  { char: 'で', romaji: 'de' },
  { char: 'ど', romaji: 'do' },
  { char: 'ば', romaji: 'ba' },
  { char: 'び', romaji: 'bi' },
  { char: 'ぶ', romaji: 'bu' },
  { char: 'べ', romaji: 'be' },
  { char: 'ぼ', romaji: 'bo' },
  { char: 'ぱ', romaji: 'pa' },
  { char: 'ぴ', romaji: 'pi' },
  { char: 'ぷ', romaji: 'pu' },
  { char: 'ぺ', romaji: 'pe' },
  { char: 'ぽ', romaji: 'po' },
]

// Dakuten and Handakuten - Katakana
const KATAKANA_VOICED = [
  { char: 'ガ', romaji: 'ga' },
  { char: 'ギ', romaji: 'gi' },
  { char: 'グ', romaji: 'gu' },
  { char: 'ゲ', romaji: 'ge' },
  { char: 'ゴ', romaji: 'go' },
  { char: 'ザ', romaji: 'za' },
  { char: 'ジ', romaji: 'ji' },
  { char: 'ズ', romaji: 'zu' },
  { char: 'ゼ', romaji: 'ze' },
  { char: 'ゾ', romaji: 'zo' },
  { char: 'ダ', romaji: 'da' },
  { char: 'ヂ', romaji: 'ji' },
  { char: 'ヅ', romaji: 'zu' },
  { char: 'デ', romaji: 'de' },
  { char: 'ド', romaji: 'do' },
  { char: 'バ', romaji: 'ba' },
  { char: 'ビ', romaji: 'bi' },
  { char: 'ブ', romaji: 'bu' },
  { char: 'ベ', romaji: 'be' },
  { char: 'ボ', romaji: 'bo' },
  { char: 'パ', romaji: 'pa' },
  { char: 'ピ', romaji: 'pi' },
  { char: 'プ', romaji: 'pu' },
  { char: 'ペ', romaji: 'pe' },
  { char: 'ポ', romaji: 'po' },
]

// Digraphs/Yōon - Hiragana
const HIRAGANA_DIGRAPHS = [
  { char: 'きゃ', romaji: 'kya' },
  { char: 'きゅ', romaji: 'kyu' },
  { char: 'きょ', romaji: 'kyo' },
  { char: 'しゃ', romaji: 'sha' },
  { char: 'しゅ', romaji: 'shu' },
  { char: 'しょ', romaji: 'sho' },
  { char: 'ちゃ', romaji: 'cha' },
  { char: 'ちゅ', romaji: 'chu' },
  { char: 'ちょ', romaji: 'cho' },
  { char: 'にゃ', romaji: 'nya' },
  { char: 'にゅ', romaji: 'nyu' },
  { char: 'にょ', romaji: 'nyo' },
  { char: 'ひゃ', romaji: 'hya' },
  { char: 'ひゅ', romaji: 'hyu' },
  { char: 'ひょ', romaji: 'hyo' },
  { char: 'みゃ', romaji: 'mya' },
  { char: 'みゅ', romaji: 'myu' },
  { char: 'みょ', romaji: 'myo' },
  { char: 'りゃ', romaji: 'rya' },
  { char: 'りゅ', romaji: 'ryu' },
  { char: 'りょ', romaji: 'ryo' },
  { char: 'ぎゃ', romaji: 'gya' },
  { char: 'ぎゅ', romaji: 'gyu' },
  { char: 'ぎょ', romaji: 'gyo' },
  { char: 'じゃ', romaji: 'ja' },
  { char: 'じゅ', romaji: 'ju' },
  { char: 'じょ', romaji: 'jo' },
  { char: 'びゃ', romaji: 'bya' },
  { char: 'びゅ', romaji: 'byu' },
  { char: 'びょ', romaji: 'byo' },
  { char: 'ぴゃ', romaji: 'pya' },
  { char: 'ぴゅ', romaji: 'pyu' },
  { char: 'ぴょ', romaji: 'pyo' },
]

// Digraphs/Yōon - Katakana
const KATAKANA_DIGRAPHS = [
  { char: 'キャ', romaji: 'kya' },
  { char: 'キュ', romaji: 'kyu' },
  { char: 'キョ', romaji: 'kyo' },
  { char: 'シャ', romaji: 'sha' },
  { char: 'シュ', romaji: 'shu' },
  { char: 'ショ', romaji: 'sho' },
  { char: 'チャ', romaji: 'cha' },
  { char: 'チュ', romaji: 'chu' },
  { char: 'チョ', romaji: 'cho' },
  { char: 'ニャ', romaji: 'nya' },
  { char: 'ニュ', romaji: 'nyu' },
  { char: 'ニョ', romaji: 'nyo' },
  { char: 'ヒャ', romaji: 'hya' },
  { char: 'ヒュ', romaji: 'hyu' },
  { char: 'ヒョ', romaji: 'hyo' },
  { char: 'ミャ', romaji: 'mya' },
  { char: 'ミュ', romaji: 'myu' },
  { char: 'ミョ', romaji: 'myo' },
  { char: 'リャ', romaji: 'rya' },
  { char: 'リュ', romaji: 'ryu' },
  { char: 'リョ', romaji: 'ryo' },
  { char: 'ギャ', romaji: 'gya' },
  { char: 'ギュ', romaji: 'gyu' },
  { char: 'ギョ', romaji: 'gyo' },
  { char: 'ジャ', romaji: 'ja' },
  { char: 'ジュ', romaji: 'ju' },
  { char: 'ジョ', romaji: 'jo' },
  { char: 'バ', romaji: 'ba' },
  { char: 'ビ', romaji: 'bi' },
  { char: 'ブ', romaji: 'bu' },
  { char: 'ベ', romaji: 'be' },
  { char: 'ボ', romaji: 'bo' },
  { char: 'ピャ', romaji: 'pya' },
  { char: 'ピュ', romaji: 'pyu' },
  { char: 'ピョ', romaji: 'po' },
]

export default function Letters() {
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [options, setOptions] = useState({ top: '', right: '', bottom: '', left: '' })
  const [correctPosition, setCorrectPosition] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [mistakes, setMistakes] = useState([])
  const [score, setScore] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mode, setMode] = useState('jp-to-en')
  const [alphabets, setAlphabets] = useState(['hiragana'])
  const [currentDirection, setCurrentDirection] = useState('jp-to-en')
  const [usedCharacters, setUsedCharacters] = useState([])
  const [gameEnded, setGameEnded] = useState(false)

  const getCharacterSet = useCallback(() => {
    let combined = []

    if (alphabets.includes('hiragana')) {
      combined = [...combined, ...HIRAGANA_DATA]
    }
    if (alphabets.includes('katakana')) {
      combined = [...combined, ...KATAKANA_DATA]
    }

    if (alphabets.includes('voiced')) {
      if (alphabets.includes('hiragana')) {
        combined = [...combined, ...HIRAGANA_VOICED]
      }
      if (alphabets.includes('katakana')) {
        combined = [...combined, ...KATAKANA_VOICED]
      }
    }

    if (alphabets.includes('digraphs')) {
      if (alphabets.includes('hiragana')) {
        combined = [...combined, ...HIRAGANA_DIGRAPHS]
      }
      if (alphabets.includes('katakana')) {
        combined = [...combined, ...KATAKANA_DIGRAPHS]
      }
    }

    return combined
  }, [alphabets])

  const generateQuestion = useCallback(() => {
    const dataset = getCharacterSet()
    const availableChars = dataset.filter((char) => !usedCharacters.includes(char.char))

    if (availableChars.length === 0) {
      setGameEnded(true)
      return
    }

    let direction = mode
    if (mode === 'random') {
      direction = Math.random() > 0.5 ? 'jp-to-en' : 'en-to-jp'
    }
    setCurrentDirection(direction)

    const randomChar = availableChars[Math.floor(Math.random() * availableChars.length)]

    const distractors = []
    while (distractors.length < 3) {
      const distractor = dataset[Math.floor(Math.random() * dataset.length)]
      const distractorValue = direction === 'jp-to-en' ? distractor.romaji : distractor.char
      const correctValue = direction === 'jp-to-en' ? randomChar.romaji : randomChar.char

      if (distractorValue !== correctValue && !distractors.includes(distractorValue)) {
        distractors.push(distractorValue)
      }
    }

    const positions = ['top', 'right', 'bottom', 'left']
    const correctPos = positions[Math.floor(Math.random() * 4)]

    const allOptions = {}
    let distractorIndex = 0
    const correctAnswer = direction === 'jp-to-en' ? randomChar.romaji : randomChar.char

    positions.forEach((pos) => {
      if (pos === correctPos) {
        allOptions[pos] = correctAnswer
      } else {
        allOptions[pos] = distractors[distractorIndex++]
      }
    })

    setCurrentQuestion({ ...randomChar, direction })
    setOptions(allOptions)
    setCorrectPosition(correctPos)
    setSelectedAnswer(null)
    setFeedback(null)
    setUsedCharacters((prev) => [...prev, randomChar.char])
  }, [mode, getCharacterSet, usedCharacters])

  useEffect(() => {
    if (!currentQuestion && !gameEnded) {
      generateQuestion()
    }
  }, [currentQuestion, gameEnded, generateQuestion])

  const handleAnswer = useCallback(
    (position) => {
      if (isTransitioning || feedback || gameEnded) return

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
          }, 50)
        }, 200)
      } else {
        setFeedback('wrong')
        setTotalAnswered(totalAnswered + 1)

        const mistake = {
          character: currentQuestion.char,
          romaji: currentQuestion.romaji,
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
      gameEnded,
    ]
  )

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (isTransitioning || feedback || gameEnded) return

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
  }, [handleAnswer, isTransitioning, feedback, gameEnded])

  const resetGame = () => {
    setScore(0)
    setTotalAnswered(0)
    setMistakes([])
    setUsedCharacters([])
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
    setUsedCharacters([])
    setGameEnded(false)
    setCurrentQuestion(null)
  }

  const toggleAlphabet = (alphabet) => {
    if (alphabets.includes(alphabet)) {
      if (
        (alphabet === 'hiragana' || alphabet === 'katakana') &&
        alphabets.filter((a) => a === 'hiragana' || a === 'katakana').length === 1
      ) {
        return
      }
      setAlphabets(alphabets.filter((a) => a !== alphabet))
    } else {
      setAlphabets([...alphabets, alphabet])
    }
    setUsedCharacters([])
    setGameEnded(false)
    setCurrentQuestion(null)
  }

  const getModeLabel = () => {
    if (mode === 'jp-to-en') return 'あ ⟵ A'
    if (mode === 'en-to-jp') return 'あ ⟶ A'
    return 'あ ⟷ A'
  }

  const getTotalCharacters = () => {
    return getCharacterSet().length
  }

  const getButtonClass = (position) => {
    const baseClass = 'relative group transition-all duration-200 transform hover:scale-105'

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

    return `${baseClass} bg-white hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 border-2 border-gray-200 hover:border-indigo-300`
  }

  // if (gameEnded) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-indigo-50 p-4 md:p-8 flex items-center justify-center">
  //       <Card className="max-w-2xl w-full p-12 text-center bg-white/80 backdrop-blur-sm border-2 border-indigo-200">
  //         <div className="mb-6">
  //           <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
  //             <Trophy className="w-12 h-12 text-white" />
  //           </div>
  //           <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
  //             Practice Complete!
  //           </h2>
  //           <p className="text-gray-600 text-lg mb-2">
  //             You have completed all {getTotalCharacters()} characters
  //           </p>
  //           <div className="flex items-center justify-center gap-8 my-8">
  //             <div>
  //               <p className="text-5xl font-bold text-indigo-600">{score}</p>
  //               <p className="text-sm text-gray-500">Correct</p>
  //             </div>
  //             <div className="text-4xl text-gray-300">/</div>
  //             <div>
  //               <p className="text-5xl font-bold text-gray-400">{totalAnswered}</p>
  //               <p className="text-sm text-gray-500">Total</p>
  //             </div>
  //           </div>
  //           <p className="text-2xl font-semibold text-gray-700 mb-8">
  //             {totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0}% Accuracy
  //           </p>
  //         </div>
  //         <Button
  //           onClick={resetGame}
  //           size="lg"
  //           className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
  //         >
  //           <RefreshCw className="w-5 h-5 mr-2" />
  //           Start New Round
  //         </Button>
  //       </Card>
  //     </div>
  //   )
  // }

  if (!currentQuestion) return null

  const centerDisplay =
    currentDirection === 'jp-to-en' ? currentQuestion.char : currentQuestion.romaji

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-indigo-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              かな Learning
            </h1>
            <p className="text-gray-600">
              Use arrow keys or tap to answer • {usedCharacters.length} / {getTotalCharacters()}{' '}
              characters
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Card className="px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-indigo-100">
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
              className="border-2 border-indigo-200 hover:bg-indigo-50"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        <TooltipProvider>
          <div className="flex flex-wrap gap-3 mb-0">
            <Button
              onClick={cycleMode}
              variant="outline"
              className="border-2 border-purple-200 hover:bg-purple-50 flex items-center gap-2"
            >
              {mode === 'random' ? (
                <Shuffle className="w-4 h-4" />
              ) : (
                <ArrowRightLeft className="w-4 h-4" />
              )}
              <span className="font-mono text-lg">{getModeLabel()}</span>
            </Button>

            <div className="flex gap-2 flex-wrap">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => toggleAlphabet('hiragana')}
                    variant={alphabets.includes('hiragana') ? 'default' : 'outline'}
                    className={
                      alphabets.includes('hiragana')
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        : 'border-2 border-indigo-300 hover:bg-indigo-50 text-indigo-700'
                    }
                  >
                    ひらがな
                    <Badge
                      variant="secondary"
                      className={
                        alphabets.includes('hiragana')
                          ? 'ml-2 bg-white/20 text-white'
                          : 'ml-2 bg-indigo-100 text-indigo-700'
                      }
                    >
                      46
                    </Badge>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Basic Japanese syllabary (46 characters)</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => toggleAlphabet('katakana')}
                    variant={alphabets.includes('katakana') ? 'default' : 'outline'}
                    className={
                      alphabets.includes('katakana')
                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                        : 'border-2 border-purple-300 hover:bg-purple-50 text-purple-700'
                    }
                  >
                    カタカナ
                    <Badge
                      variant="secondary"
                      className={
                        alphabets.includes('katakana')
                          ? 'ml-2 bg-white/20 text-white'
                          : 'ml-2 bg-purple-100 text-purple-700'
                      }
                    >
                      46
                    </Badge>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Used for foreign words & emphasis (46 characters)</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => toggleAlphabet('voiced')}
                    variant={alphabets.includes('voiced') ? 'default' : 'outline'}
                    className={
                      alphabets.includes('voiced')
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'border-2 border-emerald-300 hover:bg-emerald-50 text-emerald-700'
                    }
                  >
                    <span className="text-lg font-bold">゛゜</span>
                    <Badge
                      variant="secondary"
                      className={
                        alphabets.includes('voiced')
                          ? 'ml-2 bg-white/20 text-white'
                          : 'ml-2 bg-emerald-100 text-emerald-700'
                      }
                    >
                      +50
                    </Badge>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-semibold mb-1">Dakuten & Handakuten</p>
                  <p>Voiced sounds: か→が, さ→ざ, た→だ</p>
                  <p>Semi-voiced: は→ば, は→ぱ</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => toggleAlphabet('digraphs')}
                    variant={alphabets.includes('digraphs') ? 'default' : 'outline'}
                    className={
                      alphabets.includes('digraphs')
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'border-2 border-amber-300 hover:bg-amber-50 text-amber-700'
                    }
                  >
                    <span className="text-base font-bold">きゃ</span>
                    <Badge
                      variant="secondary"
                      className={
                        alphabets.includes('digraphs')
                          ? 'ml-2 bg-white/20 text-white'
                          : 'ml-2 bg-amber-100 text-amber-700'
                      }
                    >
                      +72
                    </Badge>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-semibold mb-1">Yōon (Contracted Sounds)</p>
                  <p>Combinations with small や、ゆ、よ</p>
                  <p>Examples: きゃ (kya), しゅ (shu), ちょ (cho)</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </TooltipProvider>

        {gameEnded ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentQuestion.char}-${currentDirection}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.1 }}
              className="relative w-full max-w-2xl mx-auto mb-12"
            >
              <h1 className="text-4xl text-center rounded-3xl flex flex-col items-center justify-center shadow-lg p-6">
                Game ended check your mistake or reset game
              </h1>
            </motion.div>
          </AnimatePresence>
        ) : (
          ''
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentQuestion.char}-${currentDirection}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="relative w-full max-w-2xl mx-auto mb-12"
          >
            <div className="grid grid-cols-3 grid-rows-3 gap-0 aspect-square">
              <div className="col-start-2 flex items-end justify-center -mb-10">
                <button
                  onClick={() => handleAnswer('top')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'top'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg`}
                >
                  <ArrowUp className="w-5 h-5 mb-2 opacity-50" />
                  <span className="text-2xl font-semibold">{options.top}</span>
                </button>
              </div>

              <div className="row-start-2 flex items-center justify-end -mr-10">
                <button
                  onClick={() => handleAnswer('left')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'left'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg`}
                >
                  <ArrowLeft className="w-5 h-5 mb-2 opacity-50" />
                  <span className="text-2xl font-semibold">{options.left}</span>
                </button>
              </div>

              <div className="row-start-2 col-start-2 flex items-center justify-center">
                <motion.div
                  animate={feedback === 'correct' ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 0.1 }}
                  className={`w-28 h-28 rounded-3xl flex items-center justify-center shadow-2xl ${
                    feedback === 'correct'
                      ? 'bg-gradient-to-br from-green-400 to-green-500'
                      : feedback === 'wrong'
                      ? 'bg-gradient-to-br from-red-400 to-red-500'
                      : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                  }`}
                >
                  <span
                    className={`font-bold text-white ${
                      centerDisplay.length > 2 ? 'text-2xl' : 'text-4xl'
                    }`}
                  >
                    {centerDisplay}
                  </span>
                </motion.div>
              </div>

              <div className="row-start-2 col-start-3 flex items-center justify-start -ml-10">
                <button
                  onClick={() => handleAnswer('right')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'right'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg`}
                >
                  <ArrowRight className="w-5 h-5 mb-2 opacity-50" />
                  <span className="text-2xl font-semibold">{options.right}</span>
                </button>
              </div>

              <div className="row-start-3 col-start-2 flex items-start justify-center -mt-10">
                <button
                  onClick={() => handleAnswer('bottom')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'bottom'
                  )} w-28 h-28 rounded-3xl flex flex-col items-center justify-center shadow-lg`}
                >
                  <ArrowDown className="w-5 h-5 mb-2 opacity-50" />
                  <span className="text-2xl font-semibold">{options.bottom}</span>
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
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center shadow-lg">
                            <span
                              className={`font-bold text-white ${
                                mistake.character.length > 2 ? 'text-2xl' : 'text-3xl'
                              }`}
                            >
                              {mistake.character}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <div>{mistake.romaji}</div>
                            <Badge variant="outline" className="mt-1 text-xs">
                              {mistake.direction === 'jp-to-en' ? 'JP→EN' : 'EN→JP'}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">You answered:</span>
                          <span className="font-semibold text-red-600 text-lg">
                            {mistake.userAnswer}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Correct answer:</span>
                          <span className="font-semibold text-green-600 text-lg">
                            {mistake.correctAnswer}
                          </span>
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
