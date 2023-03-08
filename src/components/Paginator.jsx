const Paginator = ({ currentPage, totalPages, url, onChangePage }) => {
  const limit = 3;

  const spantoinit = currentPage > limit;
  const spantoend = totalPages - currentPage > limit;

  const pagesToRender = Array.from({ length: totalPages }, (_, i) => i + 1);

  let startIndex;
  let endIndex;

  if (currentPage < 3) {
    startIndex = 0;
    endIndex = 5;
  } else if (totalPages - currentPage < 5) {
    startIndex = totalPages - 5;
    endIndex = totalPages;
  } else {
    startIndex = currentPage - limit;
    endIndex = currentPage + limit - 1;
  }

  const pagesToShow = pagesToRender.slice(startIndex, endIndex);

  return totalPages > 2
    ? (
      <div className="w-full flex items-center justify-between">
        <nav className="flex">
          {currentPage !== 1 && (
            <button
              onClick={() => onChangePage(currentPage - 1)}
              className="relative inline-flex items-center rounded-full p-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}

          {spantoinit && (
            <span className="relative flex items-center pl-2 py-2 text-sm font-semibold text-gray-700">
                ...
            </span>
          )}

          {pagesToShow.map((page) => (
            <button
              key={page}
              onClick={() => onChangePage(page)}
              className={`${
                page === currentPage
                  ? "bg-[#323BD9] text-white hover:bg-opacity-70 hover:[bg-[#323BD9]]"
                  : "text-gray-900 hover:bg-gray-50"
              } relative rounded-full flex items-center m-2 p-2 text-sm font-semibold `}
            >
              {page}
            </button>
          ))}

          {spantoend && (
            <span className="relative flex items-center pr-2 py-2 text-sm font-semibold text-gray-700">
                ...
            </span>
          )}
          {currentPage !== totalPages && (
            <button
              onClick={() => onChangePage(currentPage + 1)}
              className="relative inline-flex items-center rounded-full px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </nav>
      </div>
    )
    : null;
};

export default Paginator;
