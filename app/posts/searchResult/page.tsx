"use client";

import { useSearchParams } from "next/navigation";

const SearchResult = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");

  return (
    <div>
    {query}
    </div>
  );
};

export default SearchResult;
