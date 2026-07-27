import { useDispatch, useSelector } from 'react-redux'
import { useGetTodosQuery } from '../api/apiSlice'
import { addSaved, selectSavedItems } from '../saved/savedSlice'
import TaskCard from '../../components/TaskCard'

export default function TasksPage() {
  const dispatch = useDispatch()
  const {
    data: todos,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetTodosQuery()
  const savedItems = useSelector(selectSavedItems)
  const savedIds = new Set(savedItems.map((item) => item.id))

  if (isLoading) {
    return (
      <div className="container">
        <h1>Tasks</h1>
        <div className="state-box">Loading todos…</div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="container">
        <h1>Tasks</h1>
        <div className="state-box state-error">
          <p>Couldn't load todos.</p>
          <p style={{ fontSize: 13 }}>
            {error?.status ? `Status: ${error.status}` : String(error)}
          </p>
          <button className="btn-primary" onClick={refetch}>
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Tasks {isFetching && <small>(refreshing…)</small>}</h1>
      <p>Live todo list from DummyJSON. Save the ones you want to track.</p>
      <div className="card-grid">
        {todos.map((item) => (
          <TaskCard
            key={item.id}
            id={item.id}
            todo={item.todo}
            completed={item.completed}
            userId={item.userId}
            isSaved={savedIds.has(item.id)}
            onSave={(payload) => dispatch(addSaved(payload))}
          />
        ))}
      </div>
    </div>
  )
}
