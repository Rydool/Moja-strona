import HomeView from "../../components/views/HomeView";
import { pageMetadata } from "../../lib/meta";

export const metadata = {
  ...pageMetadata({
    plPath: "/",
    lang: "en",
    title: "Kacper Zboch — Automation and Robotics",
    description:
      "Portfolio of Kacper Zboch — Automation and Robotics student at Rzeszów University of Technology. Robotics and mechatronics projects, experience in control cabinet prefabrication.",
  }),
  title: { absolute: "Kacper Zboch — Automation and Robotics" },
};

export default function HomeEn() {
  return <HomeView lang="en" />;
}
