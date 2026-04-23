import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddUser(){
    const [name, setName] = useState(undefined)
    const [email, setEmail] = useState(undefined)
    const [phone, setPhone] = useState(undefined)
    const [companyName, setCompanyName] = useState(undefined)
    const api = "https://jsonplaceholder.typicode.com/users"
    const navigate = useNavigate()

    const addUser = async(e) => {
        e.preventDefault()

        try{
            const response = await axios.post(api,{
                "name":name,
                "email":email,
                "phone":phone,
                "company":{
                    "name": companyName
                }
            })
            console.log(response.data)
            navigate("/users")
        }
        catch(err){
            console.log(err.message)
        }
    }

    return(
        <div className="container-fluid">
            <div className="card mt-2">
                <div className="card-header text-center">
                    <h2>Add User</h2>
                </div>
                <div className="card-body">
                    <form onSubmit={(e)=>addUser(e)}>
                        <div className="mt-4">
                            <label>Name</label>
                            <input type="text" className="form-control" required="required"
                            onChange={(e)=>setName(e.target.value)}/>
                        </div>
                        <div className="mt-4">
                            <label>Email</label>
                            <input type="text" className="form-control" required="required"
                            onChange={(e)=>setEmail(e.target.value)}/>
                        </div>
                        <div className="mt-4">
                            <label>Phone</label>
                            <input type="text" className="form-control" required="required"
                            onChange={(e)=>setPhone(e.target.value)}/>
                        </div>
                        <div className="mt-4">
                            <label>Company Name</label>
                            <input type="text" className="form-control" required="required"
                            onChange={(e)=>setCompanyName(e.target.value)}/>
                        </div>
                        <div className="mt-4">
                            <input type="submit" value="Add User" className="btn btn-primary"/>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddUser