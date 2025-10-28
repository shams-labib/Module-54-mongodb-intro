import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {

    const user = useLoaderData();
    console.log(user)

    const handleAddUser = (e)=>{
           e.preventDefault();
           const name = e.target.name.value;
           const email = e.target.email.value;
           
           const updateUser = {name, email};

           fetch(`http://localhost:3000/users/${user._id}`, {
            method:'PATCH',
            headers: {
                'content-type' : 'application/json'
            },

            body: JSON.stringify(updateUser)

           }).then(res => res.json()).then(data =>{
            console.log('after update ' , data)
            if(data.modifiedCount){
                alert('Data updated')
            }
           })
    }

    return (
        <div>
          <h1>This is update user</h1> 

          <form onSubmit={handleAddUser}>
             <input type="text" name="name" id="" defaultValue={user.name} />
            <br />
            <input type="email" name="email" id="" defaultValue={user.email} />
            <br />
            <input type="submit" value="Update user" />
           </form> 
        </div>
    );
};

export default UpdateUser;