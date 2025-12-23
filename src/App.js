import ReactDOM from "react-dom/client";
import {SearchBar} from "./components/SearchBar";
const App=()=>{
    return <div>
        <SearchBar/>
    </div>
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>)