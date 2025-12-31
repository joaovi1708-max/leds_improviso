import "./style.css";
import { UserCircle } from "lucide-react";

export default function Perfil({ nome = "Sem nome", email = "Sem email", img }) {
    return (
        <section className="perfil">
            <div className="contentPerfil">
                <div className="contentImgPerfil texto">
                    <UserCircle size={40} strokeWidth={1.5} />
                </div>
                <div className="infoPerfil">
                    <span className="nome texto">{nome}</span>
                    <span className="cargo textLight">{email}</span>
                </div>
            </div>
        </section>
    )
}