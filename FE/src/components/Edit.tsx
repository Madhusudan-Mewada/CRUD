import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Edit() {
    const [value, setValue] = useState({});

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8080/read/${id}`)
            .then(res => {
                setValue(res.data.data.result[0]);
            })
            .catch(err => {
                alert(err.response.data.message);
            });

    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8080/update/${id}`, value)
            .then(res => {
                alert(res.data.message);
                navigate('/');
            })
            .catch(err => {
                alert(err.response.data.message);
            });
    }

    const handleValue = (e) => {
        console.log(e.target.value);
        setValue({
            ...value,
            name: e.target.value
        });

    }

    const handleEmail = (e) => {
        setValue({
            ...value,
            email: e.target.value
        });
    }
    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <div className="d-flex justify-content-between mb-3">
                    <h3>Student Data</h3>
                    <Link to="/" className="btn btn-secondary">
                        Home
                    </Link>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                        <label htmlFor="name">Name</label>
                        <input
                            id="name"
                            name="name"
                            className="form-control"
                            type="text"
                            placeholder="Enter your name"
                            required
                            value={value.name || ""}
                            onChange={handleValue}
                        />
                    </div>

                    <div className="mb-2">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            className="form-control"
                            type="email"
                            placeholder="Enter your email"
                            required
                            value={value.email || ""}
                            onChange={handleEmail}
                        />
                    </div>

                    <button type="submit" className="btn btn-success">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Edit;