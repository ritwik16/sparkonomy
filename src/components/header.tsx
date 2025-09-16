import { Box, Button, Typography ,styled} from "@mui/material"
import ArrowBackIosOutlinedIcon from '@mui/icons-material/ArrowBackIosOutlined';
import profile from '../profile.png'

export default function Header(){
    return(
        <BoxContainer>
            <ButtonContainer>
                <Button startIcon= {<ArrowBackIosOutlinedIcon/>} sx={{color:'black'}}>Back</Button>
            </ButtonContainer>
            <DashboardContainer>
                            <Typography variant="subtitle1">Dashboard</Typography>
            </DashboardContainer>

            <ProfileContainer>
                <ProfileImg
                src={profile}
                alt="Income Chart"
            />
            </ProfileContainer>
            
        </BoxContainer>
    )
}

const BoxContainer = styled(Box)({
  display:'flex',
  flexDirection:'row',
  justifyContent:"space-evenly",
  alignItems:'center',
  margin:'1rem 0'
});

const ProfileImg = styled("img")({
  width: "40px",       // control size
  height: "40px",
  borderRadius: "50%", // make it round
  objectFit: "cover",
});

const ButtonContainer = styled(Box)({
    display:'flex',
  justifyContent:'flex-start',
  flex:1,
  alignItems:'flex-start'
});

const DashboardContainer = styled(Box)({
  display:'flex',
  flex:1,
  justifyContent:'center',
  alignItems:'center'
});

const ProfileContainer = styled(Box)({
  display:'flex',
  flex:1,
  justifyContent:'flex-end',
  alignItems:'center'
});
