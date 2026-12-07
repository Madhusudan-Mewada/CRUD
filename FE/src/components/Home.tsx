import axios from "axios"
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";




function Home() {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:8080/")
            .then(res => setData(res.data.data.result))
            .catch(error => console.log(error));
    }, []);


    const handleDelete = (id: number) => {
        axios.delete(`http://localhost:8080/delete/${id}`)
            .then(res => {
                setData(data.filter((s: { id: number }) => s.id !== id));
            })
            .catch(error => console.log(error));
    };


    return (
        <>
            <div className="d-flex vh-100 bg-primary justify-content-center align-items-center  py-10">
                <div className="w-50 h-100  bg-white rounded p-10 overflow-auto m-10">
                    <div className="flex fle justify-between">
                        <h3>Student data</h3>
                        <div className="d-flex justify-content-end">
                            <Link to="/create" className="btn btn-success"> Create +</Link>
                        </div>
                    </div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Name</th>
                                <th>email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((s) => {
                                return <tr key={s.id}>
                                    <td>{s.id}</td>
                                    <td>{s.name}</td>
                                    <td>{s.email}</td>
                                    <td>
                                        <Link to={`/read/${s.id}`} className="btn btn-sm btn-info">Read</Link>
                                        <Link to={`/edit/${s.id}`} className="btn btn-sm btn-primary mx-2">Edit</Link>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    )
}

export default Home