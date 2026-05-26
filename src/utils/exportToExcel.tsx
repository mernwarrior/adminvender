// utils/exportToExcel.ts
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import React, { useState } from "react";
import { Button } from "@mui/material";
import CircularProgress from '@mui/material/CircularProgress';

export function downloadCSVAsExcel(csvString: string, filename = "data.xlsx") {
    // Step 1: Split CSV string into lines
    const lines = csvString.trim().split("\n");

    // Step 2: Parse each line into array
    const rows = lines.map(line => {
        // Remove surrounding quotes and split by '","'
        return line.replace(/^"|"$/g, "").split('","');
    });

    // Step 3: Convert to worksheet and workbook
    const worksheet = XLSX.utils.aoa_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Step 4: Write and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, filename);
};

type Props = {
    fileName: string;
    fetchFunction: () => Promise<string>
}
export const ExportToExcelBtn = (props: Props) => {
    const { fetchFunction, fileName } = props;
    const [loading, setLoading] = useState(false);
    const handdleExport = async () => {
        try {
            setLoading(true);
            const data = await fetchFunction();
            downloadCSVAsExcel(data, fileName);
            setLoading(false);
        }
        catch (err) {

        }
    }

    return (
        <Button onClick={handdleExport} variant="contained" sx={{ gap: 4 }}>
            Export {loading && <CircularProgress size={15} color="secondary" />}
        </Button>
    )
}
