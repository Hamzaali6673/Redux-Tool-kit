import { useDispatch, useSelector } from 'react-redux'
import { removeSaved, selectSavedItems } from './savedSlice'
import TaskCard from '../../components/TaskCard'

export default function SavedPage() {
  const dispatch = useDispatch()
  const savedItems = useSelector(selectSavedItems)

  return (
    <div className="container">
      <h1>Saved</h1>
      <p>Todos you've saved from the Tasks page.</p>
      {savedItems.length === 0 ? (
        <div className="state-box">
          Nothing saved yet. Go to <strong>/tasks</strong> and save a few.
        </div>
      ) : (
        <div className="card-grid">
          {savedItems.map((item) => (
            <TaskCard
              key={item.id}
              id={item.id}
              todo={item.todo}
              completed={item.completed}
              userId={item.userId}
              onRemove={(id) => dispatch(removeSaved(id))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
