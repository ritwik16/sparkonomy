import { Box,Card, IconButton, Typography ,styled} from "@mui/material"
import ControlPointOutlinedIcon from '@mui/icons-material/ControlPointOutlined';



export default function CreatingInvoice(){
    return(
    <BoxContainer >
    <CardContainer>
        <IconButton >
            <GradientIcon/>
        </IconButton>
        <Header variant="h5">Create New Invoice</Header>
        <Caption variant="caption">Start by creating and sending new invoice</Caption>
        
        
    </CardContainer>
    <OrCaptionContainer>
            <OrCaption variant="caption">Or Upload an existing invoice and set payment reminder</OrCaption>
        </OrCaptionContainer>
    </BoxContainer>
    
)
}

const BoxContainer = styled(Box)(({theme})=>({
    width:'100%',
}))

const CardContainer = styled(Card)(({theme})=>({
    display:'flex',
    borderRadius:'1rem',
    padding: '1rem 0.75rem',
    background:theme.palette.custom.lightGrey,
    // border:`0.125rem solid ${theme.palette.custom.grey}`,
    alignItems:'center',
    justifyContent:'center',
    flexDirection:'column',
    gap:'0.875rem',
    margin:'0.625rem 0'
}))

const Header = styled(Typography)(({theme})=>({
    background: theme.gradients.plus,
    fontWeight:600,
    WebkitBackgroundClip: "text",    
    WebkitTextFillColor: "transparent",
}))

const Caption = styled(Typography)(({theme})=>({
    color: theme.palette.custom.darkGrey,
    fontWeight:600
}))

const GradientIcon = styled(ControlPointOutlinedIcon)(({ theme }) => ({
  background: theme.gradients.plus, // your gradient
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontSize: "2rem",
}));

const OrCaptionContainer = styled('div')(({theme})=>({
    padding:'0.75rem 0',
    gap:'0.625rem',
    display:'flex',
    alignItems:'center',
    justifyContent:'center'
}))


const OrCaption = styled(Typography)(({theme})=>({
    color: theme.palette.custom.purple,
    fontWeight:600
}))
