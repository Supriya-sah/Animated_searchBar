import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react"; 

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

 
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="flex items-center justify-center w-full h-screen bg-gray-100">
      <div
        className={`flex items-center bg-white shadow-md rounded-full transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "w-72 px-3" : "w-12 px-0"
        }`}
      >
        <Search
          className="text-gray-500 cursor-pointer flex-shrink-0"
          onClick={() => setIsOpen(true)}
        />

      
        <input
          ref={inputRef}
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`ml-2 w-full bg-transparent outline-none text-gray-700 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onBlur={() => {
            if (query === "") setIsOpen(false);
          }}
        />

     
        {isOpen && (
          <X
            className="ml-2 text-gray-500 cursor-pointer"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
          />
        )}
      </div>
    </div>
  );
}
