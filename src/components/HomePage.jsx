import { Lock } from 'lucide-react'
import { Link } from 'react-router-dom'

function HomePage({ lessons, totalLessons, unlockedLesson, progressPercent }) {
  const completedLessons = Math.max(0, unlockedLesson - 1)

  return (
    <section className="home-page">
      <div className="hero card">
        <span className="hero-badge">مسار تعليمي مبسط</span>
        <h1>انطلق في رحلة تحويل أفكارك إلى واقع</h1>
        <p>
          البرمجة ليست مجرد رموز برمجية نحفظها، بل هي لغة العصر التي تمنحك القوة
          لتبني حلولاً ذكية ومبتكرة. في هذه المنصة، صممنا لك مساراً تعليمياً يبدأ
          معك من الصفر حتى الاحتراف، مع التركيز على المفاهيم الأساسية التي يحتاجها
          كل مبرمج صاعد.
        </p>
        <img className="hero-image" src="/image_59bd33.png" alt="" />
        <div className="home-actions">
          <Link to="/lesson/1" className="primary-btn">
            ابدأ الدورة
          </Link>
        </div>
        <p className="motivational-quote">
          "البرمجة ليست مجرد كتابة كود، بل هي وسيلة لتحويل الأفكار إلى واقع ملموس"
        </p>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <p>عدد الدروس</p>
          <h3>{totalLessons}</h3>
        </article>
        <article className="stat-card">
          <p>الدروس المكتملة</p>
          <h3>{completedLessons}</h3>
        </article>
        <article className="stat-card">
          <p>نسبة الإنجاز</p>
          <h3>{progressPercent}%</h3>
        </article>
      </div>

      <div className="card lessons-overview">
        <h2>ماذا ستتعلم في هذه الدورة؟</h2>
        <div className="lesson-cards">
          {lessons.map((lesson) => {
            const isLocked = lesson.id > unlockedLesson
            return isLocked ? (
              <div key={lesson.id} className="lesson-card-locked">
                <article>
                  <div className="lesson-card-header">
                    <h3>{`الدرس ${lesson.id}: ${lesson.title}`}</h3>
                    <Lock size={20} className="lesson-lock-icon" />
                  </div>
                  <p>{lesson.objectives[0]}</p>
                </article>
              </div>
            ) : (
              <Link key={lesson.id} to={`/lesson/${lesson.id}`} className="lesson-card-link">
                <article>
                  <h3>{`الدرس ${lesson.id}: ${lesson.title}`}</h3>
                  <p>{lesson.objectives[0]}</p>
                </article>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HomePage
