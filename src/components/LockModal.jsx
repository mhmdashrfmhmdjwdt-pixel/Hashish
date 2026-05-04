function LockModal({ open, onConfirm, onCancel }) {
  if (!open) return null

  return (
    <div className="modal-overlay">
      <div className="modal-card" role="dialog" aria-modal="true">
        <h3>الوصول محدود</h3>
        <p>هذا الدرس مقفل حاليًا. هل أكملت اختبار الدرس السابق وتريد المتابعة؟</p>
        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onConfirm}>
            نعم، أكملت
          </button>
          <button type="button" className="secondary-btn" onClick={onCancel}>
            ليس بعد
          </button>
        </div>
      </div>
    </div>
  )
}

export default LockModal
