import { FileX2 } from "lucide-react";

export default function NoData({ message = "No records found" }) {
  return (
    <div className="h-full flex flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4">
        <FileX2 className="h-10 w-10 text-gray-400" />
      </div>

      <h3 className="text-md font-semibold text-gray-700">{message}</h3>

      <p className="mt-1 text-sm text-gray-400">
        There’s nothing to display here yet.
      </p>
    </div>
  );
}
