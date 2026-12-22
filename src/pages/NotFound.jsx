import { Link } from 'react-router-dom';

// Shown for any address that isn't a page. The server answers these with a 404 status too.
const NotFound = ({ eyebrow = 'Page not found', title = 'That page isn’t here.' }) => (
  <div className="apple flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <p className="a-eyebrow">{eyebrow}</p>
    <h1 className="a-headline mt-3">{title}</h1>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
      <Link to="/" className="a-btn">Go home</Link>
      <Link to="/#projects" className="a-btn a-btn-ghost">See all projects</Link>
    </div>
  </div>
);

export default NotFound;
