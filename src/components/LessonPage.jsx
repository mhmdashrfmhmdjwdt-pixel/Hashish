import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import lessonsData from '../lessons.json'
import variablesPDF from '../assets/المتغيرات.pdf'
import constantsPDF from '../assets/الثوابت.pdf'
import conditionalsPDF from '../assets/الجمل الشرطية.pdf'
import loopsPDF from '../assets/التكرار.pdf'

const pdfMap = {
  'المتغيرات.pdf': variablesPDF,
  'الثوابت.pdf': constantsPDF,
  'الجمل الشرطية.pdf': conditionalsPDF,
  'التكرار.pdf': loopsPDF,
}

function LessonPage({ lesson, isLocked, onBlockedAccess, onPassQuiz, isFinalExam = false }) {
  const navigate = useNavigate()
  const [answers, setAnswers] = useState({})
  const [resultMessage, setResultMessage] = useState('')
  const [scorePercent, setScorePercent] = useState(null)
  const [passed, setPassed] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (isLocked) {
      onBlockedAccess()
    }
  }, [isLocked, onBlockedAccess])

  if (isLocked) {
    return null
  }

  const handleAnswerChange = (questionIndex, option) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: option }))
  }

  const mindMapNodes = [
    { id: 1, label: 'العنوان', value: lesson.title },
    {
      id: 2,
      label: 'الهدف الرئيسي',
      value: lesson.objectives[0] || 'تعرف على الفكرة الأساسية لهذا الدرس',
    },
    {
      id: 3,
      label: 'الاستخدام',
      value: lesson.content[0] || 'تطبيق العملي في الحياة اليومية',
    },
    {
      id: 4,
      label: 'النتيجة',
      value: lesson.objectives[1] || 'ستتمكن من فهم المفهوم بثقة',
    },
  ]

  const handleSubmit = (event) => {
    event.preventDefault()
    if (Object.keys(answers).length !== lesson.quiz.length) {
      setResultMessage('يرجى الإجابة على جميع الأسئلة قبل التحقق.')
      return
    }

    const correctCount = lesson.quiz.reduce(
      (count, question, index) => (answers[index] === question.correctAnswer ? count + 1 : count),
      0,
    )
    const percent = Math.round((correctCount / lesson.quiz.length) * 100)
    const isPassingScore = percent >= 50

    setScorePercent(percent)
    setPassed(isPassingScore)

    if (isPassingScore) {
      setResultMessage(
        isFinalExam
          ? 'ممتاز! لقد اجتزت الامتحان النهائي بنجاح.'
          : 'رائع! لقد نجحت في اختبار هذا الدرس وتم فتح الدرس التالي.',
      )
      if (!isFinalExam && onPassQuiz) {
        onPassQuiz()
      }
    } else {
      setResultMessage('بعض الإجابات غير صحيحة. حاول مرة أخرى للوصول للدرس التالي.')
    }
  }

  return (
    <section className="card lesson-page">
      <div className="lesson-meta">
        <span className="lesson-chip">{isFinalExam ? 'تقييم نهائي' : 'درس تفاعلي'}</span>
        <span className="lesson-chip lesson-chip-soft">
          {isFinalExam ? 'يجب النجاح للإنهاء' : 'اختبار قصير بعد الشرح'}
        </span>
      </div>
      {lesson.videoUrl ? (
        <div className="aspect-video">
          <video className="w-full h-full object-contain" controls>
            <source src={lesson.videoUrl} type="video/mp4" />
            المتصفح الخاص بك لا يدعم تشغيل الفيديو
          </video>
        </div>
      ) : lesson.imageUrl && (
        <img className="lesson-image" src={lesson.imageUrl} alt={`صورة توضيحية لدرس ${lesson.title}`} />
      )}
      <h1>{lesson.title}</h1>

      <div className="lesson-actions-row">
        <button type="button" className="primary-btn" onClick={() => setShowContent((prev) => !prev)}>
          {showContent ? 'إخفاء المحتوى التعليمي' : 'عرض المحتوى التعليمي'}
        </button>
        {lesson.pdfUrl && (
          <a href={pdfMap[lesson.pdfUrl]} target="_blank" rel="noopener noreferrer" className="primary-btn">
            عرض ملف PDF
          </a>
        )}
        <button type="button" className="quiz-start-btn" onClick={() => setShowQuiz((prev) => !prev)}>
          {showQuiz
            ? isFinalExam
              ? 'إخفاء الامتحان النهائي'
              : 'إخفاء اختبار الدرس'
            : isFinalExam
              ? 'ابدأ الامتحان النهائي'
              : 'ابدأ اختبار الدرس'}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showContent ? (
          <motion.section
            className="content-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="lesson-block">
              <h3 className="section-title">أهداف الدرس</h3>
              <ul className="bullet-list">
                {lesson.objectives.map((objective) => (
                  <li key={objective} className="lesson-text">
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lesson-block">
              <h3 className="section-title">المحتوى المنظم (خطوة بخطوة)</h3>
              <ul className="bullet-list">
                {lesson.content.map((paragraph) => (
                  <li key={paragraph} className="lesson-text">
                    {paragraph}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lesson-block mind-map-card">
              <h3 className="section-title">الخريطة الذهنية</h3>
              <div className="mind-map-grid">
                {mindMapNodes.map((node) => (
                  <article
                    key={node.id}
                    className={`mind-map-node ${
                      node.id === 1
                        ? 'mind-map-node-center'
                        : node.id === 2
                        ? 'mind-map-node-goal'
                        : node.id === 3
                        ? 'mind-map-node-usage'
                        : 'mind-map-node-result'
                    }`}
                  >
                    <h4>{node.label}</h4>
                    <p>{node.value}</p>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.div
            className="content-placeholder"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <p>اضغط على زر "عرض المحتوى التعليمي" لقراءة الشرح المنظم مع الترقيم والخريطة الذهنية.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {showQuiz && (
          <motion.form
            className="quiz-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, height: 0, y: -18 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -18 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <h3>{isFinalExam ? 'الامتحان النهائي' : 'اختبار'}</h3>
            {lesson.quiz.map((question, qIndex) => (
              <div key={question.question} className="quiz-question">
                <p>
                  {qIndex + 1}. {question.question}
                </p>
                <div className="quiz-options">
                  {question.options.map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={answers[qIndex] === option}
                        onChange={() => handleAnswerChange(qIndex, option)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <button type="submit" className="primary-btn">
              تحقق من الإجابات
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {scorePercent !== null && (
        <p className={`result-message ${passed ? 'success' : 'error'}`}>
          لقد حصلت على {scorePercent}% من الأسئلة.
        </p>
      )}
      {resultMessage && (
        <p className={`result-message ${passed ? 'success' : 'error'}`}>{resultMessage}</p>
      )}
      {!isFinalExam && passed && (() => {
        const currentIndex = lessonsData.lessons.findIndex((item) => item.id === lesson.id)
        const nextLesson = currentIndex >= 0 ? lessonsData.lessons[currentIndex + 1] : null

        return nextLesson ? (
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate(`/lesson/${nextLesson.id}`)}
          >
            الدرس التالي
          </button>
        ) : null
      })()}
    </section>
  )
}

export default LessonPage
