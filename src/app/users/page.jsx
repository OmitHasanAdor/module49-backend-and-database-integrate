import UserList from "@/components/UserList";
import { Suspense } from "react";


const UserPage = async() => {
    const res=await fetch('http://localhost:8000/user')
    const users=await res.json()
    return (
        <div>
            <h2>Users: {users.length}</h2>
            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {users.map((user)=>(
                    <div key={user.id} className="border mb-4  rounded-md shadow-md p-4">
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-600">{user.id}</p>
                    </div>
                ))}
            </div>
           <UserList users={users} />
        </div>
    );
};

export default UserPage;