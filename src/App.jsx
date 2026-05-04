import { Menu } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import lessonsData from './lessons.json'
import './App.css'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import HomePage from './components/HomePage'
import LessonPage from './components/LessonPage'
import LockModal from './components/LockModal'
import Sidebar from './components/Sidebar'

const PROGRESS_KEY = 'programming-course-progress'

function CourseLayout() {
  const navigate = useNavigate()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true)
  const [showLockModal, setShowLockModal] = useState(false)
  useEffect(() => {
    document.documentElement.setAttribute('dir', 'rtl')
    document.documentElement.setAttribute('lang', 'ar')
  }, [])

  const [lastBlockedPath, setLastBlockedPath] = useState('/')
  const [passedLessons, setPassedLessons] = useState(() => {
    const saved = localStorage.getItem(PROGRESS_KEY)
    return saved ? JSON.parse(saved) : [1]
  })

  const unlockedLesson = useMemo(() => Math.max(...passedLessons), [passedLessons])
  const isFinalExamUnlocked = unlockedLesson >= lessonsData.lessons.length
  const progressPercent = useMemo(
    () => Math.min(100, Math.round((unlockedLesson / lessonsData.lessons.length) * 100)),
    [unlockedLesson],
  )

  const persistProgress = (nextPassedLessons) => {
    const unique = [...new Set(nextPassedLessons)].sort((a, b) => a - b)
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(unique))
    setPassedLessons(unique)
  }

  const completeLesson = (lessonId) => {
    const next = [...passedLessons, lessonId + 1]
    persistProgress(next)
  }

  const handleBlockedAccess = (targetPath) => {
    setLastBlockedPath(targetPath)
    setShowLockModal(true)
  }

  const handleModalNo = () => {
    setShowLockModal(false)
    navigate(-1)
  }

  const handleModalYes = () => {
    setShowLockModal(false)
    navigate(lastBlockedPath)
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <main className="main-content" dir="rtl">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label="فتح القائمة الجانبية"
          >
            <Menu size={22} />
          </button>
          <div className="topbar-brand">
            <p className="topbar-overline">مسار البرمجة</p>
            <h2>منصة تعلم البرمجة</h2>
          </div>
          <div className="topbar-progress">
            <span>التقدم العام: {progressPercent}%</span>
            <div className="topbar-progress-track" aria-hidden="true">
              <div className="topbar-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </header>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                lessons={lessonsData.lessons}
                totalLessons={lessonsData.lessons.length}
                unlockedLesson={unlockedLesson}
                progressPercent={progressPercent}
              />
            }
          />
          {lessonsData.lessons.map((lesson) => (
            <Route
              key={lesson.id}
              path={`/lesson/${lesson.id}`}
              element={
                <LessonPage
                  lesson={lesson}
                  isLocked={lesson.id > unlockedLesson}
                  onBlockedAccess={() => handleBlockedAccess(`/lesson/${lesson.id}`)}
                  onPassQuiz={() => completeLesson(lesson.id)}
                />
              }
            />
          ))}
          <Route
            path="/final-exam"
            element={
              <LessonPage
                lesson={lessonsData.finalExam}
                isLocked={!isFinalExamUnlocked}
                onBlockedAccess={() => handleBlockedAccess('/final-exam')}
                isFinalExam
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <footer className="app-footer">
          <p>تم إعداد هذا العمل بكل شغف بواسطة محمد أشرف محمد جودة</p>
        </footer>
      </main>
      {!sidebarCollapsed && <button className="sidebar-overlay" onClick={() => setSidebarCollapsed(true)} aria-label="إغلاق القائمة" type="button" />}
      <Sidebar
        lessons={lessonsData.lessons}
        isCollapsed={sidebarCollapsed}
        progressPercent={progressPercent}
        onClose={() => setSidebarCollapsed(true)}
      />
      <LockModal open={showLockModal} onConfirm={handleModalYes} onCancel={handleModalNo} />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CourseLayout />
    </BrowserRouter>
  )
}

export default App
