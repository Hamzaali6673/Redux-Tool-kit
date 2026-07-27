import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="container">
      <h1>Taskly</h1>
      <p>
        Sign in, then head to <Link to="/tasks">/tasks</Link> to see a live
        DummyJSON todo list, and <Link to="/saved">/saved</Link> to view what
        you've saved.
      </p>
    </div>
  )
}
