import RepoInput from "./components/inputgroup";
import Heading from "./components/title";
export default function Home() {
  return (
    <div className="min-h-screen bg-black/90 flex flex-col items-center justify-center">
      <Heading />
      <RepoInput />
    </div>
  );
}
