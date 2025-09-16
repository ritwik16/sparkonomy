import { Box, Typography, Divider } from "@mui/material";

export default function Footer(){
    return(
        <Box sx={{ marginTop:'1rem',display:'flex',alignItems:'center',justifyContent:'center',color:'#999999',flexDirection:'column'}}>
            <Divider sx={{ width: '100%', marginBottom: '1rem' }} />
            
            <Typography variant="subtitle1">Sparkonomy</Typography>
            <div>
                <Typography variant="caption">Spelling the creator economy</Typography>
            </div>
        </Box>
    )
}