// 'use client'
// import { use } from "react";


const UserList = ({ users }) => {
    // const userpromise=use(users)
    // console.log(userpromise)
    return (
        <div>
            <h2>Users : {users.length}</h2>
        </div>
    );
};

export default UserList;