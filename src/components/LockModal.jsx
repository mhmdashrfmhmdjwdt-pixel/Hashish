function LockModal({ open, onHome }) {
  if (!open) return null

  return (
    <div className="modal-overlay">
      <div className="modal-card" role="dialog" aria-modal="true">
        <h3>الوصول محدود</h3>
        <p>هذا الدرس مقفل حاليًا. يرجى اكمال الدروس السابقة أولاً للوصول إلى هذا الدرس.</p>
        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onHome}>
            الصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  )
}

export default LockModal
