import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function React() {
    const { id } = useParams();
    const [value, setValue] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:8080/read/${id}`)
            .then((res) => {
                console.log(res.data)
                setValue(res.data.data.result);
            }).catch((err) => {
                console.log(err)
            })
    }, [])
    return (
        <div
            className="d-flex vh-100 justify-content-center align-items-center p-3 bg-primary"
        >
            <div
                className="bg-white rounded-4 shadow-lg p-4 overflow-auto"
                style={{ width: "100%", maxWidth: 520, maxHeight: "90vh" }}
            >
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h3 className="fw-bold mb-0">Read Data</h3>
                        <small className="text-muted">User details</small>
                    </div>
                    <span className="badge rounded-pill text-bg-primary px-3 py-2">
                        {value.length} {value.length === 1 ? "record" : "records"}
                    </span>
                </div>

                {/* List */}
                {value.length === 0 ? (
                    <div className="text-center text-muted py-5">
                        <div style={{ fontSize: 48 }}>📭</div>
                        <p className="mb-0">Koi data nahi mila</p>
                    </div>
                ) : (
                    value.map((s) => (
                        <div
                            key={s.id}
                            className="d-flex align-items-center gap-3 p-3 mb-3 rounded-3 border bg-light"
                            style={{ transition: "transform .2s, box-shadow .2s" }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-3px)";
                                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,.12)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "none";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
                            {/* Avatar */}
                            <div
                                className="d-flex justify-content-center align-items-center rounded-circle text-white fw-bold flex-shrink-0"
                                style={{
                                    width: 56,
                                    height: 56,
                                    fontSize: 22,
                                    background: "linear-gradient(135deg, #4f46e5, #ec4899)",
                                }}
                            >
                                {s.name?.charAt(0).toUpperCase()}
                            </div>

                            {/* Info */}
                            <div className="flex-grow-1 overflow-hidden">
                                <h6 className="fw-semibold mb-1 text-truncate">{s.name}</h6>
                                <p className="mb-0 text-muted small text-truncate">✉️ {s.email}</p>
                            </div>

                            {/* ID */}
                            <span className="badge text-bg-secondary">#{s.id}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default React