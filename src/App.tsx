import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navegacao from "./components/Navegacao/Navegacao";

import PHome from "./pages/PHome/PHome";
import PSobre from "./pages/PSobre/PSobre";
import PContatos from "./pages/PContatos/PContatos";
import PServicos from "./pages/PServicos/PServicos";

function App() {
  return (
    <BrowserRouter>
      <Navegacao />

      <Routes>
        <Route path="/" element={<PHome />} />
        <Route path="/sobre" element={<PSobre />} />
        <Route path="/servicos" element={<PServicos />} />
        <Route path="/contatos" element={<PContatos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;