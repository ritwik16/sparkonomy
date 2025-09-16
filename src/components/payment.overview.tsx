import { Card, Typography ,styled,  CardContent,Box,} from "@mui/material"



export default function PaymentOverview(){
    return(
      
    <BoxContainer>
      <TotalCard >
        <CardContent>
          <Header variant="body2"> Total Earnings</Header>
          <Amount variant="h6"> $1,25,000</Amount>
        </CardContent>
      </TotalCard>

      <PaymentContainer>
        <Payment>
          <CardContent>
            <Header variant="subtitle2"> Payment Awaited</Header>
            <Amount variant="body1" > $25,000</Amount>
          </CardContent>
        </Payment>

        <Payment>
          <CardContent>
            <Header variant="subtitle2" > Payment Overdue</Header>
            <Amount variant="body1"> $25,000</Amount>
          </CardContent>
        </Payment>
      </PaymentContainer>
    </BoxContainer>

    )
}

const BoxContainer = styled(Box)(({theme})=>({
    width:'100%',
}))

const TotalCard = styled(Card)(({theme})=>({
    display:'flex',
    borderRadius:'1rem',
    // padding: '1rem 0.75rem',
    background:theme.palette.custom.white,
    border:`0.125rem solid ${theme.palette.custom.lightGrey}`,
    // alignItems:'center',
    flexDirection:'column',
    // gap:'0.875rem',
    margin:'0.625rem 0'
}))

const Header = styled(Typography)(({theme})=>({
    color: theme.palette.custom.darkGrey,
    fontWeight:600
}))

const Amount = styled(Typography)(({theme})=>({
    color: theme.palette.custom.purple,
    fontWeight:600
}))

const PaymentContainer = styled(Box)(({theme})=>({
    display:'flex',
    gap:'1rem'

}))

const Payment = styled(Card)(({theme})=>({
    background:theme.palette.custom.white,
    border:`0.125rem solid ${theme.palette.custom.lightGrey}`,
    flex:1,
    margin:'0.625rem 0',
    borderRadius:'1rem'
}))