import { HomePage } from "@/components/pages/HomePage";
import { hasRoadmapSample } from "@/lib/roadmapSample";

export default function Page() {
  return <HomePage showRoadmapSample={hasRoadmapSample()} />;
}
