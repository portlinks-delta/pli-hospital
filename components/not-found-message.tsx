import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

type Props = {
  name: string;
  backUrl: string;
};

export function NotFoundMessage({ name, backUrl }: Props) {
  return (
    <div className="mx-auto w-full max-w-lg p-6">
      <EmptyState
        title={`${name} not found`}
        description="It may have been deleted, or the link is wrong."
      >
        <Button asChild variant="outline">
          <Link href={backUrl}>Go back</Link>
        </Button>
      </EmptyState>
    </div>
  );
}
