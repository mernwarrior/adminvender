import { Box } from "@mui/system";
import CircularProgress from '@mui/material/CircularProgress';
import { Typography } from "@mui/material";

const TableStatusLoader = ({ text }: { text?: string }) => {
    return (
        <Box sx={{ display: 'flex', alignItems: "center", gap: 2 }}>
            <CircularProgress size={20} />
            <Typography >{text ?? 'Progress..'}</Typography>
        </Box>
    )
};
export default TableStatusLoader