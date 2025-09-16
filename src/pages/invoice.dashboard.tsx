import { Card,styled} from "@mui/material";
import CreatingInvoice from "../components/creating.invoice";
import Header from "../components/header";
import IncomeThread from "../components/income.thread";
import PaymentOverview from "../components/payment.overview";
import InvoiceView from "../components/invoice";
import { mockInvoices } from "../data/mock.data";
import Footer from "../components/footer";




export default function InvoiceDashboard(){
    return(
        <>
            <Header/>
            <AppContainer>
                    <CreatingInvoice/>
                    <PaymentOverview/>
                    <IncomeThread/>
                    <InvoiceView invoices={mockInvoices}/>

                    <Footer/>
            </AppContainer>


    
        </>
    )
}

const AppContainer = styled(Card)(({ theme }) => ({
  display:'flex',
  flexDirection:'column',
  alignItems:'center',
  backgroundColor: theme.palette.custom.white,
  borderTopLeftRadius:'1rem',
  borderTopRightRadius: '1rem',
  padding:'1rem 0.75rem',
}));