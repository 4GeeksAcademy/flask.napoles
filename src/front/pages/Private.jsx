import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }
    }, []);

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 text-center">
                    <h1>¡Bienvenido a la zona privada! 🔒</h1>
                    <p className="lead mt-3">
                        Solo los usuarios autenticados pueden ver esta página.
                    </p>
                    <div className="alert alert-success mt-4">
                        Estás correctamente autenticado.
                    </div>
                </div>
            </div>
        </div>
    );
};
