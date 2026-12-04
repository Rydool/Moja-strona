import NewsView from "../../components/views/NewsView";
import { getPosts } from "../../lib/content";

export default function AktualnosciPage() {
  return <NewsView lang="pl" posts={getPosts("pl")} />;
}
