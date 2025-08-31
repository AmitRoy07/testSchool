import Exhibition from "../exhibition/Exhibition";
import Appointments from "../appointments/Appointments";
import Choose from "../choose/Choose";
import Clients from "../clients/Clients";
import Trusted from "../trusted/Trusted";
import Hero from "../Hero/Hero";
/* --------------------------------- PAGE ---------------------------------- */
export default function PSELandingPage() {
  return (
    <>
    <Hero />
    <Trusted />
    <Clients />
    <Choose />
    <Appointments />
    <Exhibition />
    </>
  );
}
