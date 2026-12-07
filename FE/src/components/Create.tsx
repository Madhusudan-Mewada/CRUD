import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
function Create() {
    const [values, setvalues] = useState({
        name: '',
        email: '',
    })
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8080/student", values)
            .then(res => {
                alert(res.data.message),
                    navigate('/')
            })
            .catch(error => alert(error))
    }

    const handleValue = (e) => {
        setvalues({
            ...values,
            name: e.target.value
        })
    }
    const handleEmail = (e) => {
        setvalues({
            ...values,
            email: e.target.value
        })
    }


    return (
        <>
            <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
                <div className="w-50  bg-white rounded p-3">
                    <form onSubmit={handleSubmit}>
                        <div className="flex fle justify-between">
                            <h3>Student data</h3>
                            <div className="d-flex justify-content-end">
                                <Link to="/" className="btn btn-secondary"> {`<`} Home </Link>
                            </div>
                        </div>
                        <div>
                            <div className="mb-2">
                                <label htmlFor="">Name</label>
                                <input className="form-control" type="text" placeholder="enter your name" required onChange={handleValue} />
                            </div>
                            <div className="mb-2">
                                <label htmlFor="">Email</label>
                                <input className="form-control" type="email" placeholder="enter your email" required onChange={handleEmail} />
                            </div>
                        </div>
                    </form>
                    <button className="btn btn-success " onClick={handleSubmit}>Submit</button>
                </div>
            </div>
        </>
    )
}

export default Create