export default function TaskCard({
  id,
  todo,
  completed,
  userId,
  onSave,
  onRemove,
  isSaved,
}) {
  return (
    <div className="card">
      <div className="card-todo">{todo}</div>
      <div className="card-meta">
        <span>User #{userId}</span>
        <span className={`badge ${completed ? 'badge-done' : 'badge-pending'}`}>
          {completed ? 'Completed' : 'Pending'}
        </span>
      </div>
      <div className="card-meta">
        <span>ID: {id}</span>
      </div>
      {(onSave || onRemove) && (
        <div className="card-actions">
          {onSave && (
            <button
              className="btn-primary"
              onClick={() => onSave({ id, todo, completed, userId })}
              disabled={isSaved}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          )}
          {onRemove && (
            <button className="btn-danger" onClick={() => onRemove(id)}>
              Remove
            </button>
          )}
        </div>
      )}
    </div>
  )
}
