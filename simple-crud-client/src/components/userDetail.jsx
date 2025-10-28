import React from 'react';
import { useLoaderData } from 'react-router';


const userDetail = () => {
  const user = useLoaderData();
  console.log(user)

    return (
        <div>
            <h1>User details</h1>
        </div>
    );
};

export default userDetail;