import { useState } from 'react'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="container-fluid">
      <header>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">

                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/users">User List</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/add-user">Add User</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
      </header>
    </div>
  )
}

export default App