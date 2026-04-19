import { useEffect, useState } from "react";
import { $api } from "../../../utils/axios.instance";
import { useOutletContext } from "react-router-dom";

function Main() {
    const user = useOutletContext()
    const [todos, setTodos] = useState([])
    console.log(user)
    function submitHandler(event) {
        event.preventDefault()
        const { title, content } = event.target
        const data = {
            title: title.value,
            content: content.value
        }
        $api.post("/todos", data)
            .then(response => {
                console.log("RESPONSE: ", response);
                setTodos(prev => [...prev, response.data])
            })
            .catch(err => {
                console.log("ERR:", err.message);
            })
    }

    function deleteHandler(id) {
        $api.delete("/todos/" + id)
            .then(response => {
                console.log("RESPONSE: ", response);
                if (response.status === 204) {
                    setTodos(prev => {
                        return prev.filter(todo => todo.id !== id)
                    })
                }
            })
            .catch(err => {
                console.log("ERR:", err.message);
            })
    }


    console.log("TODOS: ", todos);

    return (
        <div>
            <form onSubmit={submitHandler}>
                <label htmlFor="title">title</label>
                <input type="text" id="title" />
                <label htmlFor="content">content</label>
                <input type="text" id="content" />
                <input type="submit" value="add todo" />
            </form>
            TODO List
            <div>
                {
                    todos.length > 0 && todos.map(todo => {
                        return (
                            <div key={todo.id}>
                                <h3>{todo.title}</h3>
                                <p>{todo.content}</p>
                                <button onClick={() => deleteHandler(todo.id)}>delete</button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default Main;