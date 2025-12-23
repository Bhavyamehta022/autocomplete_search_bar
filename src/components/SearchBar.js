import { useState, useEffect, useRef } from "react";
export const SearchBar = () => {
  const [input, setInput] = useState("");
  const [suggestedVal, setSuggestedVal] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const cache = useRef({});
  const fetchRes = async () => {
    if (cache.current[input]) {
      setSuggestedVal(cache.current[input]);
    } else {
      console.log("api call");
      const data = await fetch(
        `https://dummyjson.com/recipes/search?q=${input}`
      );
      const json = await data.json();
      setSuggestedVal(json.recipes);
      cache.current[input] = json.recipes;
    }
  };
  const handleClick = (v) => {
    console.log("v", v);
    setInput(v.name);
    setIsOpen(false);
  };
  useEffect(() => {
    const id = setTimeout(() => {
      fetchRes();
    }, 300);
    return () => {
      clearTimeout(id);
    };
  }, [input]);
  return (
    <div className="searchBar">
      <input
        type="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() =>
          setTimeout(() => {
            setIsOpen(true);
          }, 10)
        }
        onBlur={() =>
          setTimeout(() => {
            setIsOpen(true);
          }, 10)
        }
      />
      {input.length != 0 && isOpen && (
        <div className="suggestionBox">
          {suggestedVal.map((v) => (
            <span
              key={v.id}
              onClick={() => {
                console.log(v);
                handleClick(v);
              }}
            >
              {v.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
