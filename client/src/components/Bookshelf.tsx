import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useEffect, useState, type WheelEvent } from 'react';
import type { Resource } from '../types';

const shelfTones = ['amber', 'cobalt', 'emerald', 'plum'];
const covers: Record<string, string> = {
  'book-pride-prejudice': 'https://covers.openlibrary.org/b/isbn/9780141439518-M.jpg',
  'book-sherlock-holmes': 'https://covers.openlibrary.org/b/isbn/9780140439076-M.jpg',
  'book-frankenstein': 'https://covers.openlibrary.org/b/isbn/9780141439471-M.jpg',
};

export function Bookshelf({ books, showDetails }: { books: Resource[]; showDetails: (book: Resource) => void }) {
  const groups = [...new Set(books.map(book => book.category))].map(category => ({
    category,
    books: books.filter(book => book.category === category),
  }));

  return <div className="bookshelf" aria-label="Bookshelf">
    {groups.map((group, index) => <BookShelfRow key={group.category} {...group} tone={shelfTones[index % shelfTones.length]} showDetails={showDetails} />)}
  </div>;
}

function BookShelfRow({ category, books, tone, showDetails }: { category: string; books: Resource[]; tone: string; showDetails: (book: Resource) => void }) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  useEffect(() => { const update = () => setPageSize(window.innerWidth >= 1200 ? 7 : window.innerWidth >= 900 ? 5 : window.innerWidth >= 600 ? 3 : 2); update(); window.addEventListener('resize', update); return () => window.removeEventListener('resize', update); }, []);
  useEffect(() => setPage(current => Math.min(current, Math.max(0, Math.ceil(books.length / pageSize) - 1))), [books.length, pageSize]);
  const pageCount = Math.max(1, Math.ceil(books.length / pageSize));
  const visibleBooks = books.slice(page * pageSize, (page + 1) * pageSize);
  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) < 4 && Math.abs(event.deltaY) < 12) return;
    event.preventDefault();
    const direction = (event.deltaX || event.deltaY) > 0 ? 1 : -1;
    setPage(current => Math.max(0, Math.min(pageCount - 1, current + direction)));
  };
  return <section className={`book-shelf shelf-${tone}`} aria-label={`${category} books`}>
    <header className="book-shelf-header">
      <div><h2>{category}</h2><span>{books.length} {books.length === 1 ? 'book' : 'books'}</span></div>
      <div className="book-shelf-arrows"><button className="shelf-page-button" aria-label="Previous books page" title="Oldingi kitoblar" disabled={page === 0} onClick={() => setPage(current => Math.max(0, current - 1))}><ChevronLeft size={16}/><span>Oldingi</span></button><button className="shelf-page-button next" aria-label="Next books page" title="Keyingi kitoblar" disabled={page >= pageCount - 1} onClick={() => setPage(current => Math.min(pageCount - 1, current + 1))}><span>Keyingi</span><ChevronRight size={16}/></button></div>
    </header>
    <div className="book-shelf-stage">
    <div className="book-shelf-track" key={page} onWheel={handleWheel}>
      {visibleBooks.map(book => <button className="book-cover-card" key={book.id} onClick={() => showDetails(book)} aria-label={`${book.title} details`}>
        <span className="book-cover" style={(book.cover || covers[book.id]) ? { backgroundImage: `url(${book.cover || covers[book.id]})` } : undefined}>
          {!(book.cover || covers[book.id]) && <><BookOpen size={20}/><strong>{book.title}</strong><small>{book.tags[0] || 'Book'}</small></>}
          <span className="book-cover-shade"/>
        </span>
      </button>)}
    </div>
    <div className="acrylic-holder" aria-hidden="true"><i/><i/></div>
    </div>
  </section>;
}
