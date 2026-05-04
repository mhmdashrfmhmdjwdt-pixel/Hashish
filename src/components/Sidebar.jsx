import { BookOpen, ChevronDown, FileCheck2, Home, Info, Lock, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Sidebar({ lessons, isCollapsed, progressPercent, unlockedLesson, onClose }) {
  const { pathname } = useLocation()
  const [lessonsOpen, setLessonsOpen] = useState(pathname.startsWith('/lesson/'))

  const closeSidebar = () => {
    if (onClose) {
      onClose()
    }
  }

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-title">القائمة الرئيسية</h2>
        <p className="sidebar-subtitle">تنقل سريع وسهل داخل المنصة</p>
        <div className="sidebar-progress">
          <div className="sidebar-progress-label">
            <span>تقدمك</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="sidebar-progress-track" aria-hidden="true">
            <div className="sidebar-progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>
      <nav>
        <ul className="sidebar-list">
          <li>
            <Link className={`sidebar-link ${pathname === '/' ? 'active' : ''}`} to="/" onClick={closeSidebar}>
              <Home size={18} />
              <span>الرئيسية</span>
            </Link>
          </li>
          <li className="sidebar-group">
            <button
              type="button"
              className={`sidebar-link sidebar-dropdown-btn ${pathname.startsWith('/lesson/') ? 'active' : ''}`}
              onClick={() => setLessonsOpen((prev) => !prev)}
            >
              <BookOpen size={18} />
              <span>الدروس</span>
              <ChevronDown size={16} className={`chevron ${lessonsOpen ? 'open' : ''}`} />
            </button>
            {lessonsOpen && (
              <ul className="sidebar-sublist">
                {lessons.map((lesson) => {
                  const isLocked = lesson.id > unlockedLesson
                  return (
                    <li key={lesson.id}>
                      {isLocked ? (
                        <button type="button" className="sidebar-link sidebar-sublink disabled-link" disabled>
                          <Lock size={16} className="lock-icon" />
                          <span>{lesson.title}</span>
                        </button>
                      ) : (
                        <Link
                          className={`sidebar-link sidebar-sublink ${pathname === `/lesson/${lesson.id}` ? 'active' : ''}`}
                          to={`/lesson/${lesson.id}`}
                          onClick={closeSidebar}
                        >
                          <span>{lesson.title}</span>
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </li>
          <li>
            <Link
              className={`sidebar-link ${pathname === '/final-exam' ? 'active' : ''}`}
              to="/final-exam"
              onClick={closeSidebar}
            >
              <FileCheck2 size={18} />
              <span>الامتحان النهائي</span>
            </Link>
          </li>
          <li>
            <Link
              className={`sidebar-link ${pathname === '/about' ? 'active' : ''}`}
              to="/about"
              onClick={closeSidebar}
            >
              <Info size={18} />
              <span>نبذة عن المنصة</span>
            </Link>
          </li>
          <li>
            <Link
              className={`sidebar-link ${pathname === '/contact' ? 'active' : ''}`}
              to="/contact"
              onClick={closeSidebar}
            >
              <MessageCircle size={18} />
              <span>تواصل معنا</span>
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
