import { useEffect, useState } from "react";

import {
  Table as CNTable,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";

interface SoundData {
  id: number;
  created_at: string;
  current_red_road: string;
  soundA_level: number;
  soundB_level: number;
  soundC_level: number;
  soundD_level: number;
}

export default function Table() {
  const [data, setData] = useState<SoundData[] | []>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://lropzpgfrbvchmsnugza.supabase.co/rest/v1/sound_data",
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxyb3B6cGdmcmJ2Y2htc251Z3phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NjYwMjYsImV4cCI6MjA3MTU0MjAyNn0.73_sx9no9SO9xS73eFfhT4p_c2OF_ZbaljxTM52J9M4",
              apikey:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxyb3B6cGdmcmJ2Y2htc251Z3phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NjYwMjYsImV4cCI6MjA3MTU0MjAyNn0.73_sx9no9SO9xS73eFfhT4p_c2OF_ZbaljxTM52J9M4",
              "Content-Type": "application/json",
            },
          }
        );
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  console.log(data);
  return (
    <div className="container mx-auto yt-16 border border-muted rounded-md">
      <CNTable>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Current Block</TableHead>
            <TableHead>Sensor A</TableHead>
            <TableHead>Sensor B</TableHead>
            <TableHead>Sensor C</TableHead>
            <TableHead>Sensor D</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.id}</TableCell>
              <TableCell>{format(item.created_at, "PPP")}</TableCell>
              <TableCell>{format(item.created_at, "HH:mm")}</TableCell>
              <TableCell>{item.current_red_road}</TableCell>
              <TableCell>{120 - item.soundA_level}</TableCell>
              <TableCell>{120 - item.soundB_level}</TableCell>
              <TableCell>{120 - item.soundC_level}</TableCell>
              <TableCell>{120 - item.soundD_level}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </CNTable>
    </div>
  );
}
