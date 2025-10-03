import { useEffect, useState } from "react";
import Table from "../components/Table";
import type { TableRow } from "../components/Table";

type ArtworkApiResponse = {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
};

const mainPage = () => {
  const [artworks, setArtworks] = useState<TableRow[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [first, setFirst] = useState(0);

  const fetchArtworks = async (page: number) => {
    try {
      const apiRes = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${page}`
      );
      const resData = await apiRes.json();

      const mapped = resData.data.map(
        (item: ArtworkApiResponse, idx: number) => {
          return {
            idx,
            id: item.id,
            title: item.title,
            place_of_origin: item.place_of_origin,
            artist_display: item.artist_display,
            inscriptions: item.inscriptions || "_",
            date_start: item.date_start,
            date_end: item.date_end,
          };
        }
      );

      setArtworks(mapped);
      setTotalRecords(resData.pagination.total);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchArtworks(1);
  }, []);

  const handlePage = (event: any) => {
    const page = event.page + 1;
    setFirst(event.first);
    fetchArtworks(page);
  };

  return (
    <div className="h-screen">
      <Table
        data={artworks}
        totalRecords={totalRecords}
        first={first}
        onPage={handlePage}
      />
    </div>
  );
};

export default mainPage;
