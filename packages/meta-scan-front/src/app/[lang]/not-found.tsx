import { getDictionary } from "@/dictionaries";
import { NotFoundContent } from "@/ui/organisms/NotFoundContent";

export default async function NotFound() {
  const [ko, en] = await Promise.all([getDictionary("ko"), getDictionary("en")]);

  return <NotFoundContent copy={{ ko: ko.notFound, en: en.notFound }} />;
}
