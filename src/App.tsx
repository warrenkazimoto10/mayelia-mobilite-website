import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Network from "./pages/Network";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import EspacePro from "./pages/EspacePro";
import NotFound from "./pages/NotFound";
// Services détaillés
import ControleTechnique from "./pages/services/ControleTechnique";
import CIVIO from "./pages/services/CIVIO";
import JaugeageBaremage from "./pages/services/JaugeageBaremage";
import PreVisite from "./pages/services/PreVisite";
import Pesee from "./pages/services/Pesee";
import Assistance from "./pages/services/Assistance";
import TransportUrbain from "./pages/services/TransportUrbain";
import Logistique from "./pages/services/Logistique";
import DocumentsIdentite from "./pages/services/DocumentsIdentite";
import DemandeCni from "./pages/services/DemandeCni";

import CarteResident from "./pages/services/CarteResident";
import CarteConsulaire from "./pages/services/CarteConsulaire";
import ServicesVisas from "./pages/services/ServicesVisas";
import CertificatResidence from "./pages/services/CertificatResidence";
import Remorquage from "./pages/services/Remorquage";
import AmenagementEspaces from "./pages/services/AmenagementEspaces";
import MarchesPaiementDigital from "./pages/services/MarchesPaiementDigital";
import GestionEspacesMarchands from "./pages/services/GestionEspacesMarchands";
import ValorisationInfrastructures from "./pages/services/ValorisationInfrastructures";
import AmenagementMarches from "./pages/services/AmenagementMarches";
// Pages supplémentaires
import Carrieres from "./pages/Carrieres";
import MurExcellence from "./pages/MurExcellence";
import Galerie from "./pages/Galerie";
import Telechargements from "./pages/Telechargements";
import EspaceClient from "./pages/EspaceClient";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/controle-technique" element={<ControleTechnique />} />
              <Route path="/services/civio" element={<CIVIO />} />
              <Route path="/services/jaugeage-baremage" element={<JaugeageBaremage />} />
              <Route path="/services/pre-visite" element={<PreVisite />} />
              <Route path="/services/pesee" element={<Pesee />} />
              <Route path="/services/assistance" element={<Assistance />} />
              <Route path="/services/transport-urbain" element={<TransportUrbain />} />
              <Route path="/services/logistique" element={<Logistique />} />
              <Route path="/services/logistique-livraison" element={<Logistique />} />
              <Route path="/services/documents-identite" element={<DocumentsIdentite />} />
              <Route path="/services/demande-cni" element={<DemandeCni />} />
              <Route path="/services/carte-resident-non-cedeao" element={<CarteResident />} />
              <Route path="/services/carte-cedeao" element={<CarteResident />} />
              <Route path="/services/carte-consulaire" element={<CarteConsulaire />} />
              <Route path="/services/service-visas" element={<ServicesVisas />} />
              <Route path="/services/certificat-residence" element={<CertificatResidence />} />
              <Route path="/services/services-visas" element={<ServicesVisas />} />
              <Route path="/services/remorquage" element={<Remorquage />} />
              <Route path="/services/amenagement-espaces" element={<AmenagementEspaces />} />
              <Route path="/services/marches-paiement-digital" element={<MarchesPaiementDigital />} />
              <Route path="/services/gestion-espaces-marchands" element={<GestionEspacesMarchands />} />
              <Route path="/services/valorisation-infrastructures" element={<ValorisationInfrastructures />} />
              <Route path="/services/amenagement-marches" element={<AmenagementMarches />} />
              <Route path="/carrieres" element={<Carrieres />} />
              <Route path="/excellence" element={<MurExcellence />} />
              <Route path="/galerie" element={<Galerie />} />
              <Route path="/telechargements" element={<Telechargements />} />
              <Route path="/espace-client" element={<EspaceClient />} />
              <Route path="/reseau" element={<Network />} />
              <Route path="/espace-pro" element={<EspacePro />} />
              <Route path="/reservation" element={<Booking />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
