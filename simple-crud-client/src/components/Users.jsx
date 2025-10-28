import React, { use, useState } from 'react';
import { Link } from 'react-router';

const Users = ({userPromise}) => {

    const data = use(userPromise);
    const [users, setUsers] = useState(data);
    console.log(users)

    
    const handleAddUser = e=>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);

        const newUser = {name, email}

        // backend e data pathanor jonno
        fetch("http://localhost:3000/users", {
            method: 'POST',
            headers:{
                'content-type' : "application/json"
            },
            body: JSON.stringify(newUser)
        }).then(res => res.json()).then(data =>{
            console.log("after fetching data", data);
            if(data.insertedId){
                alert('data added successfully')
                newUser._id = data.insertedId;
                const newUsers = [...users, newUser];
                setUsers(newUsers)
                e.target.reset()
            }
        })
    }

    const handleDelete = (id)=>{
           console.log('delete a user', id)

           fetch(`http://localhost:3000/users/${id}`, {
            method:'DELETE'
           }).then(res => res.json()).then(data =>{
            console.log('after delete', data);
            if(data.deletedCount){
                alert('data deleted success');
                const remaining = users.filter(user => user._id !== id);
                setUsers(remaining)
            }
           })
    }

    return (
        <div>
            <h1>Current users : {users.length}</h1>
           <form onSubmit={handleAddUser}>
             <input type="text" name="name" id="" />
            <br />
            <input type="email" name="email" id="" />
            <br />
            <input type="submit" value="Add now" />
           </form>

           <p>----------</p>

           <div>
           {
            users.map(item => <p key={item._id}>{item.name} {item.email}
            <Link to={`/users/${item._id}`}>Details</Link>
            <Link to={`/update/${item._id}`}>Edit</Link>
            <button onClick={()=> handleDelete(item._id)}>x</button>
            </p>)
           }
           </div>
        </div>
    );
};

export default Users;