import { Link } from 'react-router';
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <p>You can go back to the <Link to="/">home page</Link>.</p>
    </div>
  )
}