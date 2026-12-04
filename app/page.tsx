import HomeView from "../components/views/HomeView";
import { alternates } from "../lib/meta";

export const metadata = { alternates: alternates("/", "pl") };

export default function Home() {
  return <HomeView lang="pl" />;
}
