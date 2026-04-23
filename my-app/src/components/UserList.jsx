import axios from "axios"
import { useEffect, useState } from "react"

function UserList() {
    const [users, setUsers] = useState([])
    const api = "https://jsonplaceholder.typicode.com/users"

    useEffect(() => {
            const getUsers = async () => {
                const response = await axios.get(api)
                setUsers(response.data)
            }
            getUsers()
    }, [])

    const deleteUser = async (id) => {
        try{
            await axios.delete(api + `/${id}`)
            setUsers([...users].filter(user=>user.id!=id))
        }
        catch(err){
            console.log(err.message)
        }
    }

    return (
        <div>
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Phone</th>
                        <th scope="col">Company Name</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user, index) => (
                            <tr key={index}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.company.name}</td>
                                <td><button className="btn btn-warning mb-2 mt-2" onClick={() => deleteUser(user.id)}>Delete User</button></td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default UserList