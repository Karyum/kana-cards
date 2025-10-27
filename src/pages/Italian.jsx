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

// Italian vocabulary data organized by sets
const VOCABULARY_SETS = {
  set1: {
    name: 'Basics & Pronouns',
    words: [
      { it: 'Ciao', en: 'Hello / Hi' },
      { it: 'Arrivederci', en: 'Goodbye' },
      { it: 'Sì', en: 'Yes' },
      { it: 'No', en: 'No' },
      { it: 'Grazie', en: 'Thank you' },
      { it: 'Prego', en: "You're welcome" },
      { it: 'Per favore', en: 'Please' },
      { it: 'Mi dispiace', en: "I'm sorry" },
      { it: 'Buongiorno', en: 'Good morning' },
      { it: 'Buonasera', en: 'Good evening' },
      { it: 'Buonanotte', en: 'Good night' },
      { it: 'Io', en: 'I / me' },
      { it: 'Tu', en: 'You' },
      { it: 'Lui', en: 'He' },
      { it: 'Lei', en: 'She / You (formal)' },
      { it: 'Questo', en: 'This' },
      { it: 'Quello', en: 'That' },
      { it: 'Chi', en: 'Who' },
      { it: 'Cosa', en: 'What' },
      { it: 'Dove', en: 'Where' },
    ],
  },
  set2: {
    name: 'Numbers & Days',
    words: [
      { it: 'Uno', en: 'One' },
      { it: 'Due', en: 'Two' },
      { it: 'Tre', en: 'Three' },
      { it: 'Quattro', en: 'Four' },
      { it: 'Cinque', en: 'Five' },
      { it: 'Sei', en: 'Six' },
      { it: 'Sette', en: 'Seven' },
      { it: 'Otto', en: 'Eight' },
      { it: 'Nove', en: 'Nine' },
      { it: 'Dieci', en: 'Ten' },
      { it: 'Oggi', en: 'Today' },
      { it: 'Domani', en: 'Tomorrow' },
      { it: 'Ieri', en: 'Yesterday' },
      { it: 'Lunedì', en: 'Monday' },
      { it: 'Martedì', en: 'Tuesday' },
      { it: 'Mercoledì', en: 'Wednesday' },
      { it: 'Giovedì', en: 'Thursday' },
      { it: 'Venerdì', en: 'Friday' },
      { it: 'Sabato', en: 'Saturday' },
      { it: 'Domenica', en: 'Sunday' },
    ],
  },
  set3: {
    name: 'Common Verbs',
    words: [
      { it: 'Essere', en: 'To be' },
      { it: 'Avere', en: 'To have' },
      { it: 'Andare', en: 'To go' },
      { it: 'Venire', en: 'To come' },
      { it: 'Fare', en: 'To do / make' },
      { it: 'Dire', en: 'To say' },
      { it: 'Vedere', en: 'To see' },
      { it: 'Mangiare', en: 'To eat' },
      { it: 'Bere', en: 'To drink' },
      { it: 'Dormire', en: 'To sleep' },
      { it: 'Lavorare', en: 'To work' },
      { it: 'Studiare', en: 'To study' },
      { it: 'Capire', en: 'To understand' },
      { it: 'Volere', en: 'To want' },
      { it: 'Potere', en: 'Can / be able to' },
      { it: 'Dovere', en: 'Must / have to' },
      { it: 'Scrivere', en: 'To write' },
      { it: 'Leggere', en: 'To read' },
      { it: 'Comprare', en: 'To buy' },
      { it: 'Parlare', en: 'To speak' },
    ],
  },
  set4: {
    name: 'Nouns & Adjectives',
    words: [
      { it: 'Casa', en: 'House' },
      { it: 'Auto', en: 'Car' },
      { it: 'Treno', en: 'Train' },
      { it: 'Libro', en: 'Book' },
      { it: 'Scuola', en: 'School' },
      { it: 'Insegnante', en: 'Teacher' },
      { it: 'Studente', en: 'Student' },
      { it: 'Cane', en: 'Dog' },
      { it: 'Gatto', en: 'Cat' },
      { it: 'Acqua', en: 'Water' },
      { it: 'Cibo', en: 'Food' },
      { it: 'Film', en: 'Movie' },
      { it: 'Buono', en: 'Good' },
      { it: 'Cattivo', en: 'Bad' },
      { it: 'Grande', en: 'Big' },
      { it: 'Piccolo', en: 'Small' },
      { it: 'Bello', en: 'Beautiful / Nice' },
      { it: 'Brutto', en: 'Ugly' },
      { it: 'Nuovo', en: 'New' },
      { it: 'Vecchio', en: 'Old' },
    ],
  },
  set5: {
    name: 'Simple Phrases',
    words: [
      { it: 'Come ti chiami?', en: "What's your name?" },
      { it: 'Mi chiamo ~', en: 'My name is ~' },
      { it: 'Come stai?', en: 'How are you?' },
      { it: 'Sto bene', en: "I'm fine" },
      { it: 'Non capisco', en: "I don't understand" },
      { it: 'Capisco', en: 'I understand' },
      { it: 'Quanto costa?', en: 'How much does it cost?' },
      { it: 'Dove sei?', en: 'Where are you?' },
      { it: 'Mi piace', en: 'I like it' },
      { it: 'Non mi piace', en: "I don't like it" },
      { it: 'Perché?', en: 'Why?' },
      { it: 'Va bene', en: "Okay / It's fine" },
      { it: 'Aspetta', en: 'Wait' },
      { it: 'Andiamo', en: "Let's go" },
      { it: 'Per piacere', en: 'Please (formal)' },
      { it: 'Grazie mille', en: 'Thank you very much' },
      { it: 'Piacere di conoscerti', en: 'Nice to meet you' },
      { it: 'A dopo', en: 'See you later' },
      { it: 'Buona fortuna', en: 'Good luck' },
      { it: 'Aiuto!', en: 'Help!' },
    ],
  },
}

export default function ItalianGame() {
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
  const [mode, setMode] = useState('it-to-en')
  const [activeSets, setActiveSets] = useState(['set1'])
  const [currentDirection, setCurrentDirection] = useState('it-to-en')
  const [usedWords, setUsedWords] = useState([])
  const [gameEnded, setGameEnded] = useState(false)

  const speakItalian = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'it-IT'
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
    const availableWords = pool.filter((word) => !usedWords.includes(word.it))

    if (availableWords.length === 0) {
      setGameEnded(true)
      return
    }

    let direction = mode
    if (mode === 'random') {
      direction = Math.random() > 0.5 ? 'it-to-en' : 'en-to-it'
    }
    setCurrentDirection(direction)

    const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)]

    const distractors = []
    while (distractors.length < 3) {
      const distractor = pool[Math.floor(Math.random() * pool.length)]
      const distractorValue = direction === 'it-to-en' ? distractor.en : distractor.it
      const correctValue = direction === 'it-to-en' ? randomWord.en : randomWord.it

      if (distractorValue !== correctValue && !distractors.includes(distractorValue)) {
        distractors.push(distractorValue)
      }
    }

    const positions = ['top', 'right', 'bottom', 'left']
    const correctPos = positions[Math.floor(Math.random() * 4)]

    const allOptions = {}
    let distractorIndex = 0
    const correctAnswer = direction === 'it-to-en' ? randomWord.en : randomWord.it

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
    setUsedWords((prev) => [...prev, randomWord.it])

    // Auto-play if Italian is in center (it-to-en mode)
    if (direction === 'it-to-en') {
      setTimeout(() => speakItalian(randomWord.it), 200)
    }
  }, [mode, getVocabularyPool, speakItalian, usedWords])

  useEffect(() => {
    if (!gameEnded && !currentQuestion) {
      generateQuestion()
    }
  }, [gameEnded, currentQuestion, generateQuestion])

  const handleAnswer = useCallback(
    (position) => {
      if (isTransitioning || feedback || gameEnded) return

      // EN-TO-IT MODE: Two-step process (listen then confirm)
      if (currentDirection === 'en-to-it') {
        // If this is a different option than previewed, or first press
        if (previewedOption !== position) {
          setPreviewedOption(position)
          speakItalian(options[position])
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
            it: currentQuestion.it,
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

      // IT-TO-EN MODE: One-step process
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
          it: currentQuestion.it,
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
      speakItalian,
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
          if (currentDirection === 'en-to-it' && previewedOption) {
            speakItalian(options[previewedOption])
          } else {
            speakItalian(currentQuestion.it)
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
    speakItalian,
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
    const modes = ['it-to-en', 'en-to-it', 'random']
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
    if (mode === 'it-to-en') return 'IT ⟵ EN'
    if (mode === 'en-to-it') return 'IT ⟶ EN'
    return 'IT ⟷ EN'
  }

  const getTotalWords = () => {
    return getVocabularyPool().length
  }

  const getButtonClass = (position) => {
    const baseClass = 'relative group transition-all duration-200 transform hover:scale-105'

    // Show preview state in EN-TO-IT mode
    if (currentDirection === 'en-to-it' && previewedOption === position && !selectedAnswer) {
      return `${baseClass} bg-gradient-to-br from-green-400 to-green-500 text-white shadow-xl scale-105`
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

    return `${baseClass} bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 border-2 border-gray-200 hover:border-green-300`
  }

  const setColors = {
    set1: {
      active: 'bg-green-600 hover:bg-green-700',
      inactive: 'border-2 border-green-300 hover:bg-green-50 text-green-700',
    },
    set2: {
      active: 'bg-red-600 hover:bg-red-700',
      inactive: 'border-2 border-red-300 hover:bg-red-50 text-red-700',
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
      active: 'bg-rose-600 hover:bg-rose-700',
      inactive: 'border-2 border-rose-300 hover:bg-rose-50 text-rose-700',
    },
  }

  if (!currentQuestion) return null

  const centerDisplay = currentDirection === 'it-to-en' ? currentQuestion.it : currentQuestion.en

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-red-50 p-3 md:p-4 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 md:mb-6 gap-3 md:gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent mb-1 md:mb-2">
              Italiano
            </h1>
            <p className="text-sm md:text-base text-gray-600">
              {usedWords.length} / {getTotalWords()} words
            </p>
          </div>

          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <Card className="px-4 md:px-6 py-2 md:py-3 bg-white/80 backdrop-blur-sm border-2 border-green-100">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 md:w-5 md:h-5 text-amber-500" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">{score}</p>
                  <p className="text-xs text-gray-500">of {totalAnswered}</p>
                </div>
              </div>
            </Card>

            <Button
              onClick={resetGame}
              variant="outline"
              size="sm"
              className="border-2 border-green-200 hover:bg-green-50"
            >
              <RefreshCw className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
              <span className="text-xs md:text-sm">Reset</span>
            </Button>
          </div>
        </div>

        {/* Keyboard Instructions */}
        <Card className="hidden md:block mb-6 p-4 bg-gradient-to-r from-green-50 to-red-50 border-2 border-green-200">
          <div className="flex items-start gap-3">
            <Keyboard className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Controls</h3>
              <div className="grid grid-cols-1 gap-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white font-mono text-xs">
                    ↑ ↓ ← →
                  </Badge>
                  <span className="text-sm">
                    {currentDirection === 'it-to-en'
                      ? 'Select answer'
                      : '1st: Listen • 2nd: Answer'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white font-mono text-xs">
                    Space
                  </Badge>
                  <span className="flex items-center gap-1 text-sm">
                    <Volume2 className="w-3 h-3" />
                    Replay audio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <TooltipProvider>
          <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
            <div className="flex flex-wrap gap-2 md:gap-3">
              <Button
                onClick={cycleMode}
                variant="outline"
                size="sm"
                className="border-2 border-red-200 hover:bg-red-50 flex items-center gap-1 md:gap-2"
              >
                {mode === 'random' ? (
                  <Shuffle className="w-3 h-3 md:w-4 md:h-4" />
                ) : (
                  <ArrowRightLeft className="w-3 h-3 md:w-4 md:h-4" />
                )}
                <span className="font-mono text-sm md:text-lg">{getModeLabel()}</span>
              </Button>

              <Button
                onClick={() => currentQuestion && speakItalian(currentQuestion.it)}
                variant="outline"
                size="sm"
                className="border-2 border-green-200 hover:bg-green-50 flex items-center gap-1 md:gap-2"
              >
                <Volume2 className="w-3 h-3 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm">Audio</span>
              </Button>
            </div>

            <div className="flex gap-1.5 md:gap-2 flex-wrap">
              {Object.entries(VOCABULARY_SETS).map(([setId, setData]) => (
                <Tooltip key={setId}>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => toggleSet(setId)}
                      variant={activeSets.includes(setId) ? 'default' : 'outline'}
                      size="sm"
                      className={
                        activeSets.includes(setId)
                          ? `${setColors[setId].active} text-white text-xs md:text-sm px-2 md:px-3`
                          : `${setColors[setId].inactive} text-xs md:text-sm px-2 md:px-3`
                      }
                    >
                      <BookOpen className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                      {setData.name}
                      <Badge
                        variant="secondary"
                        className={
                          activeSets.includes(setId)
                            ? 'ml-1 md:ml-2 bg-white/20 text-white text-xs'
                            : 'ml-1 md:ml-2 text-xs'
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
            key={`${currentQuestion.it}-${currentDirection}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="relative w-full max-w-md md:max-w-2xl mx-auto mb-8 md:mb-12"
          >
            <div className="grid grid-cols-3 grid-rows-3 gap-1 md:gap-2 aspect-square">
              <div className="col-start-2 flex items-end justify-center">
                <button
                  onClick={() => handleAnswer('top')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'top'
                  )} w-24 h-24 md:w-28 md:h-28 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowUp className="w-4 h-4 md:w-5 md:h-5 mb-1 opacity-50" />
                  <span className="text-xs md:text-sm font-semibold text-center leading-tight">
                    {options.top}
                  </span>
                </button>
              </div>

              <div className="row-start-2 flex items-center justify-end">
                <button
                  onClick={() => handleAnswer('left')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'left'
                  )} w-24 h-24 md:w-28 md:h-28 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mb-1 opacity-50" />
                  <span className="text-xs md:text-sm font-semibold text-center leading-tight">
                    {options.left}
                  </span>
                </button>
              </div>

              <div className="row-start-2 col-start-2 flex items-center justify-center">
                <motion.div
                  animate={feedback === 'correct' ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 0.25 }}
                  className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-2xl p-3 md:p-4 ${
                    feedback === 'correct'
                      ? 'bg-gradient-to-br from-green-400 to-green-500'
                      : feedback === 'wrong'
                      ? 'bg-gradient-to-br from-red-400 to-red-500'
                      : 'bg-gradient-to-br from-green-500 to-red-600'
                  }`}
                >
                  <span className="text-sm md:text-lg font-bold text-white text-center leading-tight">
                    {centerDisplay}
                  </span>
                </motion.div>
              </div>

              <div className="row-start-2 col-start-3 flex items-center justify-start">
                <button
                  onClick={() => handleAnswer('right')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'right'
                  )} w-24 h-24 md:w-28 md:h-28 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 mb-1 opacity-50" />
                  <span className="text-xs md:text-sm font-semibold text-center leading-tight">
                    {options.right}
                  </span>
                </button>
              </div>

              <div className="row-start-3 col-start-2 flex items-start justify-center">
                <button
                  onClick={() => handleAnswer('bottom')}
                  disabled={isTransitioning || feedback}
                  className={`${getButtonClass(
                    'bottom'
                  )} w-24 h-24 md:w-28 md:h-28 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-lg p-2`}
                >
                  <ArrowDown className="w-4 h-4 md:w-5 md:h-5 mb-1 opacity-50" />
                  <span className="text-xs md:text-sm font-semibold text-center leading-tight">
                    {options.bottom}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {mistakes.length > 0 && (
          <div className="mt-8 md:mt-12">
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Past Mistakes</h2>
              <Badge
                variant="outline"
                className="bg-red-50 text-red-700 border-red-200 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm"
              >
                {mistakes.length} mistake{mistakes.length !== 1 ? 's' : ''}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              <AnimatePresence>
                {mistakes.map((mistake, index) => (
                  <motion.div
                    key={mistake.timestamp}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Card className="p-4 md:p-6 bg-white/80 backdrop-blur-sm border-2 border-red-100 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-3 md:mb-4">
                        <div className="flex-1">
                          <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                            {mistake.it}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {mistake.direction === 'it-to-en' ? 'IT→EN' : 'EN→IT'}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2 md:space-y-3">
                        <div className="flex items-center justify-between text-xs md:text-sm">
                          <span className="text-gray-600">You answered:</span>
                          <span className="font-semibold text-red-600 text-sm md:text-base">
                            {mistake.userAnswer}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs md:text-sm">
                          <span className="text-gray-600">Correct answer:</span>
                          <span className="font-semibold text-green-600 text-sm md:text-base">
                            {mistake.correctAnswer}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-gray-200">
                          <span className="text-xs text-gray-500">Translation: </span>
                          <span className="text-xs md:text-sm font-medium text-gray-700">
                            {mistake.en}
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
