import "./emptyState.css";
import Laras from "../../Assets/SVG_MEMBERS/Laras/Laras";
import Rudra from "../../Assets/SVG_MEMBERS/Rudra/Rudra";
import Nara from "../../Assets/SVG_MEMBERS/Nara/Nara";
import Agni from "../../Assets/SVG_MEMBERS/Agni/Agni";
import Akasa from "../../Assets/SVG_MEMBERS/Akasa/Akasa";
import Bayu from "../../Assets/SVG_MEMBERS/Bayu/Bayu";
import Citra from "../../Assets/SVG_MEMBERS/Citra/Citra";
import Samya from "../../Assets/SVG_MEMBERS/Samya/Samya";
import Sandi from "../../Assets/SVG_MEMBERS/Sandi/Sandi";
import Wira from "../../Assets/SVG_MEMBERS/Wira/Wira";

export default function EmptyState({ message, member }) {
  const memberList = {
    agni: Agni,
    akasa: Akasa,
    bayu: Bayu,
    citra: Citra,
    laras: Laras,
    nara: Nara,
    rudra: Rudra,
    samya: Samya,
    sandi: Sandi,
    wira: Wira,
  };

  const Member = memberList[member];

  return (
    <div className="es-container">
      <Member />
      <h2 className="es-title">{message}</h2>
    </div>
  );
}
