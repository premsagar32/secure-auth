// import {useState} from "react";
// import InputField from "./components/InputFields";

// const { useState } = require("react");

// function App(){

// const [fullName, setFullName] = useState("");
// const [email, setEmail] = useState("");
// const [password, setPassword] = useState("");
// const [confirmPass, setConfirmPass] = useState("");
// const [message, setMessage] = useState("");

// const handleClick = async () =>{
//   if (fullName.trim()===""){
//     setMessage("full name is required")
//     return;
//   }
//   else if(email===""){
//     setMessage("email is required");
//     return;
//   }else if(!email.includes("@")){
//     setMessage("enter a valid email");
//     return;
//   }else if(password===""){
//     setMessage("password do not empty");
//     return;
//   }else if(confirmPass===""){
//     setMessage("confirm password do not empty")
//     return;
//   }
//   else if(confirmPass!==password){
//     setMessage("Password didn't match");
//     return;
//   }else{
//     setMessage("all field are valid");
//   }
//   try{
//     const response = await fetch(
//       "http://localhost:5001/api/login",
//       { 
//         method : "POST",
//         headers : { 
//         "Content-Type" : "application/json"
//       },
//       body: JSON.stringify({
//         email: email,
//         password: password
//       })
//     }
//     );
//     const data = await response.json()
//     setMessage(data.message);

//   }catch(error){
//     setMessage("unable to connect backend");
//   }
// }
// return(
//   <div>
//     <InputField
//     label = "Full Name"
//     type = "name"
//     value = {fullName}
//     onChange={(e)=>setFullName(e.target.value)}
//     placeholder="Enter Your Full Name"
//     />
//     <InputField
//     label = "email"
//     type="email"
//     value={email}
//     onChange={(event)=>setEmail(event.target.value)}
//     placeholder="enter your email" 
//     />
//     <InputField
//     label = "Password"
//     type="password"
//     value={password}
//     onChange={(e)=>setPassword(e.target.value)}
//     placeholder="Enter your password"
//     />
//     <InputField
//     label="Confirm Password"
//     type="password"
//     value={confirmPass}
//     onChange={(e)=>setConfirmPass(e.target.value)}
//     placeholder="Confirm Password"
//     />
//     <button onClick={handleClick}>Login</button>
//     <p>{message}</p>
//   </div>
// );
// }

// export default App;


// function Bookcard({title, author, pages}){ 
// return( <p>Book Name is {title} its written by {author} of pages {pages}</p></>)
// }

// function App(){
// return(<><h1>My Books</h1>
// <Bookcard title = "ash" author= {"prem"} pages = {60} />
// <Bookcard title = "fire" author= {"sagar"} pages = {79} />
// <Bookcard title = "expect" author= {"mahesh"} pages = {69} />
// </>)
// }
//   function App(){
//   const book = { title : "YourGain", author : "Prem", pages : 100 } 
//   const {title, author, pages} = book 
//   return(<>
//   <h1>All Books List</h1>
//   {book.map((book)=>(<li key='book.title'>

//   </li>))}
//     </>
//    )}

// import {useState} from 'react';
// function Greeting(){ 
//     const [city, setCity] = useState("")

//     return(
//         <>
//         <input value={city} onChange={(e)=>setCity(e.target.value)}/>
//         <p>You live in {city}</p>
//         <button onClick={()=>setCity("")}>clear</button>
//         </>
//     )
// }

// function Bookcard({title, author, pages}){ 
// return(<p>Book Name is {title} its written by {author} of pages {pages}</p>)}

// function BookCard({title, author, pages}){ 
// return( <p>Book Name is {title} its written by {author} of pages {pages}</p>)
// }

// function App(){
//     const books =[ {id : 1, title : "ash", author : "prem", pages : 60},
//         {id:2, title : "fire", author : "sagar", pages : 79},
//         {id:3, title : "expect", author : "mahesh", pages : 69}
//      ]
// return(
//   <>
//   <h1>My Books</h1>
//   {books.map((book)=>(
//   <BookCard key={book.id} title={book.title} author={book.author} pages={book.pages} />
//  ))}
//  </>
// )}

// import { useState, useEffect } from "react";
// import PostList from './components/PostList'

// function App(){
//     const [toDos, setToDos] = useState([]) 
//     const [text,  setText] = useState("")

//     useEffect(()=>{
//     document.title = `${toDos.length} Tasks`
//     },[toDos])

//     function addToDo(){
//         if(text.trim()===""){
//             return 
//         }
//         setToDos([...toDos, text])
//         setText("")
//     }
//     function removeTask(taskToRemove){
//         setToDos(toDos.filter((task)=> task !== taskToRemove))
//     }

//     return(<>
//     <h1>User List</h1>
//     <PostList />

//     <input value={text} onChange={(e)=>setText(e.target.value)}></input>

//     <button onClick={addToDo}>Add Task</button>
//     <ul>
//         {toDos.length===0 ? <li>No Tasks Yet</li> : toDos.map((item)=>(
//         <li key={item}>{item}
//         <button onClick={()=>removeTask(item)}>Remove Task</button>
//         </li>
//         ))}
//     </ul>
//     </>
//     )
// }
// export default App;

// import { useState, useEffect } from 'react'

// function App() {

//     const [users, setUsers] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState("")

//     useEffect(() => {
//         async function loadUsers() {
//             try {
//                 const response = await fetch("https://jsonplaceholder.typicode.com/users")
//                 if (!response.ok) {
//                     throw new Error("server error")
//                 }
//                 const data = await response.json()
//                 setUsers(data)
//             } catch {
//                 setError("could not load posts, please try again")
//             }
//             setLoading(false)
//         }
//         loadUsers()
//     }, [])

//     if (loading) {
//         return <p>Loading...</p>
//     }
//     if (error) {
//         return <p>{error}</p>
//     }
//     return (
//         <div>
//             {users.map((user) => (<Card key={user.id} name={user.name} email={user.email} phone={user.phone} city={user.address.city} />
//             ))}
//         </div>
//     )

// }

// export default App;

import axios from 'axios'
import { useState, useEffect } from 'react'
import Card from "./components/Card"
import UserDetails from './components/UserDetails'

function App() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")  
    const [selectId, setSelectId] = useState(null)
    const [search, setSearch] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [saving, setSaving] = useState(false)
    const [saveError, setSaveError] = useState("")

    useEffect(() => {
        async function loadUsers() {
            try {
                const response = await axios.get("https://jsonplaceholder.typicode.com/users")
                setUsers(response.data)
            } catch {
                setError("could not load users")
            }
            setLoading(false)
        }
        loadUsers()
    }, [])
    if (loading) {
        return <p>Loading</p>
    }
    if (error) {
        return <p>{error}</p>
    }

    async function addUser() {
        setSaveError("")
        if (name.trim() === "" || email.trim() === "") {
            return
        }
        setSaving(true)
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/users",
                { name: name, email: email }
            )
            setUsers([...users, response.data])
            setName("")
            setEmail("")
        } catch {
            setSaveError("something went wrong while posting")
        }
        setSaving(false)
    }

    async function deleteUser(id) {
        try {
            setSaveError("")
            await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            setUsers(users.filter((user) => user.id !== id))
            if (selectId === id) {
                setSelectId(null)
            }
        } catch {
            setSaveError("can't remove user from list")
        }
    }

    const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
    return (
        <div>
            <input type="text" placeholder="Search List" value={search} onChange={(e) => setSearch(e.target.value)} />
            <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button onClick={addUser} disabled={saving}>{saving ? "Saving.." : "Add User"}</button>
            <p>{saveError}</p>
            {selectId !== null && <UserDetails userId={selectId} />}
            <h1>Users List</h1>
            <ul>
                {filteredUsers.length === 0 ? <li>No Users Found</li> : filteredUsers.map((user) => (<li key={user.id}>
                    <Card name={user.name} email={user.email} city={user.address?.city} />
                    <button onClick={() => setSelectId(user.id)}>View Details</button>
                    <button onClick={() => deleteUser(user.id)}>Remove</button>
                </li>
                ))}
            </ul>
        </div>
    )
}
export default App;