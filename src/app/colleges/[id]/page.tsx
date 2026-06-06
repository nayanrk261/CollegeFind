import { getCollegeById } from "@/lib/db";
import { notFound } from "next/navigation";
import CollegeDetailClient, { College } from "@/components/colleges/CollegeDetailClient";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function CollegeDetailPage({ params }: PageProps) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    notFound();
  }

  const college = await getCollegeById(id);
  if (!college) {
    notFound();
  }

  return <CollegeDetailClient college={college as unknown as College} />;
}
