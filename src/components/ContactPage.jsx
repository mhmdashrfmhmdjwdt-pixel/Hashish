import { useState } from 'react'

function ContactPage() {
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    problem: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSend = () => {
    alert('تم إرسال رسالتك بنجاح')
    setShowModal(false)
    setFormData({ name: '', phone: '', problem: '' })
  }

  const handleCancel = () => {
    setShowModal(false)
    setFormData({ name: '', phone: '', problem: '' })
  }

  return (
    <section className="card contact-page">
      <h1>تواصل معنا</h1>
      <p>يسعدنا دائماً استقبال استفساراتكم وملاحظاتكم حول الدورة التدريبية.</p>

      <div className="contact-details">
        <p>المسئول علي الموقع : محمد أشرف محمد جودة</p>
        <p>رقم الهاتف: 01271711755</p>
        <p>رقم الواتساب: 01271711755</p>
      </div>

      <p>
        شكراً جداً لثقتكم بنا، مع أطيب تمنياتنا لجميع الطلاب بالتفوق والنجاح
        الباهر.
      </p>

      <button className="primary-btn send-message-btn" onClick={() => setShowModal(true)}>
        إرسال رسالة
      </button>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>إرسال رسالة</h2>
            <div className="modal-content">
              <div className="form-group">
                <label htmlFor="name">الاسم</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="اكتب اسمك"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">رقم الهاتف</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="اكتب رقم الهاتف"
                />
              </div>

              <div className="form-group">
                <label htmlFor="problem">وصف المشكلة</label>
                <textarea
                  id="problem"
                  name="problem"
                  value={formData.problem}
                  onChange={handleInputChange}
                  placeholder="اشرح مشكلتك بالتفصيل"
                  rows="4"
                />
              </div>

              <div className="modal-actions">
                <button className="primary-btn" onClick={handleSend}>
                  إرسال
                </button>
                <button className="secondary-btn" onClick={handleCancel}>
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ContactPage
