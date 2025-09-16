import { Card,styled} from "@mui/material";
import CreatingInvoice from "../components/creating.invoice";
import Header from "../components/header";
import IncomeThread from "../components/income.thread";
import PaymentOverview from "../components/payment.overview";
import InvoiceView from "../components/invoice";
import { mockInvoices, timePeriods } from "../data/mock.data";
import Footer from "../components/footer";
import TimePeriodSection from "../components/time.period";
import { useState } from "react";
import { TimePeriod } from "../types";




export default function InvoiceDashboard(){
    const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>(timePeriods[1]); // 3Months default

  const handlePeriodSelect = (period: TimePeriod) => {
    setSelectedPeriod(period);
  };
    return(
        <>
            <Header/>
            <AppContainer>
                    <CreatingInvoice/>
                    <TimePeriodSection 
                        periods={timePeriods} 
                        onPeriodSelect={handlePeriodSelect} />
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