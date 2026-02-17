import React from 'react';
import './Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let start = Math.max(currentPage - 2, 0);
    let end = Math.min(start + maxPagesToShow - 1, totalPages - 1);

    if (end - start < maxPagesToShow - 1) {
      start = Math.max(end - maxPagesToShow + 1, 0);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="pagination-wrapper">
      <div className="pagination-container">
        {/* Previous Button */}
        <button
          className="pagination-btn pagination-nav"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 0}
          aria-label="Previous page"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span className="nav-text">Previous</span>
        </button>

        {/* First Page */}
        {pages[0] > 0 && (
          <>
            <button
              className="pagination-btn pagination-number"
              onClick={() => onPageChange(0)}
              aria-label="Go to page 1"
            >
              1
            </button>
            {pages[0] > 1 && <span className="pagination-ellipsis">⋯</span>}
          </>
        )}

        {/* Page Numbers */}
        <div className="pagination-numbers">
          {pages.map((page) => (
            <button
              key={page}
              className={`pagination-btn pagination-number ${page === currentPage ? 'active' : ''}`}
              onClick={() => onPageChange(page)}
              aria-label={`Go to page ${page + 1}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page + 1}
            </button>
          ))}
        </div>

        {/* Last Page */}
        {pages[pages.length - 1] < totalPages - 1 && (
          <>
            {pages[pages.length - 1] < totalPages - 2 && (
              <span className="pagination-ellipsis">⋯</span>
            )}
            <button
              className="pagination-btn pagination-number"
              onClick={() => onPageChange(totalPages - 1)}
              aria-label={`Go to page ${totalPages}`}
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Next Button */}
        <button
          className="pagination-btn pagination-nav"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
          aria-label="Next page"
        >
          <span className="nav-text">Next</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      {/* Page Info */}
      <div className="pagination-info">
        <span>Page <strong>{currentPage + 1}</strong> of <strong>{totalPages}</strong></span>
      </div>
    </div>
  );
};

export default Pagination;
