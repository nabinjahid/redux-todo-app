import notes from "../assets/images/notes.png";
import dubleTick from "../assets/images/double-tick.png";
import plusImage from "../assets/images/plus.png";
import { useDispatch} from "react-redux";
import { added, allCompleted, clearCompleted } from "../redux/todos/action";
import { useState } from "react";

const Header = () => {
  const [input , setInput] = useState()

  const dispatch = useDispatch()

  const handleAllCompleted = ()=>{
    dispatch(allCompleted())
  }
  const handleClearCompleted = ()=>{
    dispatch(clearCompleted())
  }

 

  const handleSubmit = e => {
    e.preventDefault()
    dispatch(added(input))
    setInput("")
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center bg-gray-100 px-4 py-4 rounded-md">
        <img src={notes} className="w-6 h-6" alt="Add todo" />
        <input
          onChange={(e)=>setInput(e.target.value)}
          value={input}
          type="text"
          placeholder="Type your todo"
          className="w-full text-lg px-4 py-1 border-none outline-none bg-gray-100 text-gray-500"
        />
        <button
          type="submit"
          className={`appearance-none w-8 h-8  bg-no-repeat bg-contain`}
          style={{ backgroundImage: `url(${plusImage})` }}
        ></button>
      </form>

      <ul className="flex justify-between my-4 text-xs text-gray-500">
        <li className="flex space-x-1 cursor-pointer">
          <img className="w-4 h-4" src={dubleTick} alt="Complete" />
          <span onClick={handleAllCompleted}>Complete All Tasks</span>
        </li>
        <li className="cursor-pointer" onClick={handleClearCompleted}>Clear completed</li>
      </ul>
    </div>
  );
};

export default Header;
