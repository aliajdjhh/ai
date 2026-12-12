import { StudyChat } from "@/components/study-chat";
import { getProviderStatus } from "@/lib/ai-providers";

export default function Home() {
  return <StudyChat providerStatus={getProviderStatus()} />;
}
