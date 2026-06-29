import styles from './Pagination.module.css';

function Pagination({ currentPage, pageCount, onPrevious, onNext }) {
  return (
    <div className={styles.paginationSection}>
      <button className={styles.pageButton} disabled={currentPage === 1} onClick={onPrevious}>
        Previous
      </button>
      <span className={styles.pageStatus}>Page {currentPage} of {pageCount}</span>
      <button className={styles.pageButton} disabled={currentPage === pageCount} onClick={onNext}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
