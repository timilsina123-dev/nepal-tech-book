import { useEffect, useState } from "react";
import { authApi } from "../service/authService";

import Card from "./Card";
interface RecentUploadsProps {
  title: string;
  category: string;
  description: string;
  ratings: string;
  downloads: string;
  popularity: string;
}
function RecentUploads() {
  const [recentUploads, setRecentUploads] = useState<RecentUploadsProps[]>([]);
  useEffect(() => {
    async function fetchTopSeller() {
      const res = await authApi.recentuploads();
      const data = res.data;

      setRecentUploads(data);
    }
    fetchTopSeller();
  }, []);
  return (
    <div className="mt-12">
      <div className="flex flex-col gap-1 px-4">
        <h1 className="text-xl font-semibold sm:text-2xl">Recent Uploads</h1>
        <h5 className="text-[#4B5563] max-sm:text-xs">
          Find exactly what you need from our curated collection
        </h5>
      </div>

      <Card data={recentUploads} type="Uploads" />
    </div>
  );
}

export default RecentUploads;
