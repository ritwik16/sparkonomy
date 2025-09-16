import { Box, Button, Card, IconButton, Typography, styled, Collapse } from "@mui/material"
import { theme } from "../theme/theme.d"
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import { Invoice } from '../types/index';
import { useState } from 'react';

interface InvoiceListProps {
  invoices: Invoice[];
}

export default function InvoiceView({ invoices }: InvoiceListProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleDropdownToggle = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    function getStatusButton(status: Invoice['status']) {
        switch (status) {
            case 'update-status':
                return (
                    <Button 
                        endIcon={<ArrowDropDownOutlinedIcon />} 
                        sx={{
                            background: theme.palette.custom.purple,
                            color: theme.palette.custom.white,
                            fontWeight: 500, 
                            borderRadius: '2rem'
                        }}
                    >
                        Update Status
                    </Button>
                );
            case 'unpaid':
                return (
                    <Button 
                        sx={{
                            background: theme.palette.custom.lightGrey,
                            color: theme.palette.custom.darkGrey,
                            fontWeight: 500, 
                            borderRadius: '2rem'
                        }}
                    >
                        Unpaid
                    </Button>
                );
            case 'draft':
                return (
                    <>
                        <Button 
                            sx={{
                                background: theme.palette.custom.lightGrey,
                                color: theme.palette.custom.darkGrey,
                                fontWeight: 500, 
                                borderRadius: '2rem'
                            }}
                        >
                            Draft
                        </Button>
                        <IconDiv>
                            <EditOutlinedIcon sx={{ color: theme.palette.custom.grey }} />
                        </IconDiv>
                    </>
                );
            case 'overdue':
                return (
                    <>
                        <Button 
                            sx={{
                                background: theme.palette.custom.lightRed,
                                color: theme.palette.custom.red,
                                fontWeight: 500, 
                                borderRadius: '2rem'
                            }}
                        >
                            Overdue
                        </Button>
                        <IconDiv>
                            <NotificationsNoneIcon sx={{ color: theme.palette.custom.grey }} />
                        </IconDiv>
                    </>
                );
            case 'disputed':
                return (
                    <Button 
                        sx={{
                            background: theme.palette.custom.lightRed,
                            color: theme.palette.custom.red,
                            fontWeight: 500, 
                            borderRadius: '2rem'
                        }}
                    >
                        Disputed
                    </Button>
                );
            case 'partially-paid':
                return (
                    <Button 
                        sx={{
                            background: theme.palette.custom.lightYellow,
                            color: theme.palette.custom.yellow,
                            fontWeight: 500, 
                            borderRadius: '2rem'
                        }}
                    >
                        Partially Paid
                    </Button>
                );
            case 'awaited':
                return (
                    <>
                        <Button 
                            sx={{
                                background: theme.palette.custom.lightYellow,
                                color: theme.palette.custom.yellow,
                                fontWeight: 500, 
                                borderRadius: '2rem'
                            }}
                        >
                            Awaited
                        </Button>
                        <IconDiv>
                            <NotificationsNoneIcon sx={{ color: theme.palette.custom.grey }} />
                        </IconDiv>
                    </>
                );
            case 'paid':
                return (
                    <>
                        <Button 
                            sx={{
                                background: theme.palette.custom.lightGreen,
                                color: theme.palette.custom.green,
                                fontWeight: 500, 
                                borderRadius: '2rem'
                            }}
                        >
                            Paid
                        </Button>
                    </>
                );
            default:
                return null;
        }
    }

    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
            <Box sx={{margin:'1rem 0',display:'flex',alignItems:'center'}}>
                <DropDownTextContainer>
                    <Label2 variant="subtitle1">Your Invoices</Label2>
                </DropDownTextContainer>
                <DropDownIconContainer>
                    <IconButton onClick={handleDropdownToggle}>
                        <ArrowDropDownOutlinedIcon 
                            sx={{ 
                                transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s ease'
                            }} 
                        />
                    </IconButton>
                </DropDownIconContainer>
            </Box>
            
            {/* Invoice List - Only show when dropdown is open */}
            <Collapse in={isDropdownOpen}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {invoices.map((invoice, index) => (
                        <InvoiceContainer key={invoice.id || index}>
                            <LeftDiv>
                                <Label variant="body2">
                                    {invoice.clientName}
                                </Label>
                                <Label2 variant="caption">
                                    {invoice.amount}, Due: {invoice.dueDate}
                                </Label2>
                            </LeftDiv>
                            <RightDiv>
                                {getStatusButton(invoice.status)}
                            </RightDiv>
                        </InvoiceContainer>
                    ))}
                </Box>
            </Collapse>
        </Box>
    );
}

const DropDownIconContainer = styled(Box)({
    display:'flex',
    flex:1,
    justifyContent:'flex-end'
})

const DropDownTextContainer = styled(Box)({
    display:'flex',
    flex:1,
    justifyContent:'flex-start'
})

const InvoiceContainer = styled(Card)(({ theme }) => ({
    display: 'flex',
    borderRadius: '1rem',
    padding: '1rem 0.75rem',
    border: `0.125rem solid ${theme.palette.custom.lightGrey}`,
    alignItems: 'center',
    justifyContent: 'space-between'
}));

const LeftDiv = styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column'
}));

const RightDiv = styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '0.5rem'
}));

const Label = styled(Typography)(({ theme }) => ({
    color: theme.palette.custom.grey,
    fontWeight: 600
}));

const Label2 = styled(Typography)(({ theme }) => ({
    color: theme.palette.custom.darkGrey
}));

const IconDiv = styled('div')({
    padding: '0.125rem 0.313rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
});