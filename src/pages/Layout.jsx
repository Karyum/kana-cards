import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { createPageUrl } from '@/utils'
import { BookOpen, Languages, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Layout({ children, currentPageName }) {
  const location = useLocation()

  const isHiraganaPage = location.pathname === createPageUrl('Letters')
  const isVocabularyPage = location.pathname === createPageUrl('Words')
  const isItalianPage = location.pathname === createPageUrl('Italian')

  return (
    <div className="min-h-screen">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 md:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-xl md:text-2xl font-bold text-white">日</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Language Learning
                </h1>
                <p className="text-xs text-gray-500">Master Japanese & Italian</p>
              </div>
            </div>

            <nav className="flex gap-1.5 md:gap-2">
              <Link to={createPageUrl('Letters')}>
                <Button
                  variant={isHiraganaPage ? 'default' : 'outline'}
                  size="sm"
                  className={
                    isHiraganaPage
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-xs md:text-sm px-2 md:px-4'
                      : 'border-2 border-gray-200 hover:bg-gray-50 text-xs md:text-sm px-2 md:px-4'
                  }
                >
                  <Languages className="w-3 h-3 md:w-4 md:h-4 md:mr-2" />
                  <span className="hidden md:inline">Letters</span>
                </Button>
              </Link>

              <Link to={createPageUrl('Words')}>
                <Button
                  variant={isVocabularyPage ? 'default' : 'outline'}
                  size="sm"
                  className={
                    isVocabularyPage
                      ? 'bg-blue-600 hover:bg-blue-700 text-xs md:text-sm px-2 md:px-4'
                      : 'border-2 border-gray-200 hover:bg-gray-50 text-xs md:text-sm px-2 md:px-4'
                  }
                >
                  <BookOpen className="w-3 h-3 md:w-4 md:h-4 md:mr-2" />
                  <span className="hidden md:inline">Japanese</span>
                </Button>
              </Link>

              <Link to={createPageUrl('Italian')}>
                <Button
                  variant={isItalianPage ? 'default' : 'outline'}
                  size="sm"
                  className={
                    isItalianPage
                      ? 'bg-green-600 hover:bg-green-700 text-xs md:text-sm px-2 md:px-4'
                      : 'border-2 border-gray-200 hover:bg-gray-50 text-xs md:text-sm px-2 md:px-4'
                  }
                >
                  <Globe className="w-3 h-3 md:w-4 md:h-4 md:mr-2" />
                  <span className="hidden md:inline">Italian</span>
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main>{children}</main>
    </div>
  )
}
