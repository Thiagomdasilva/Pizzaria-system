import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {

    return (

        <>

            <Navbar />

            {import.meta.env.MODE === "demo" && (
                <div className="container mt-3 text-secondary small">
                    Demonstração · Dados fictícios. Recarregue para restaurar os pedidos.
                </div>
            )}
            <Home />

        </>

    );

}

export default App;