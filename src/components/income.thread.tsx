import { Box, Card, Typography, styled } from "@mui/material";
import chart from "../chart.png";

export default function IncomeThread() {
  return (
    <BoxContainer>
      <IncomeCard>
        <Header variant="subtitle2">Income Trend</Header>
        <Sub variant="subtitle2">
          Your monthly income and growth for the last 6 months.
        </Sub>

        {/* Inserted Image */}
        <ChartImg
          src={chart}
          alt="Income Chart"
        />
      </IncomeCard>
    </BoxContainer>
  );
}

const BoxContainer = styled(Box)({
  width: "100%",
  margin: "0.625rem",
});

const IncomeCard = styled(Card)(({ theme }) => ({
  display: "flex",
  borderRadius: "1rem",
  padding: "1rem 0.75rem",
  border: `0.125rem solid ${theme.palette.custom.lightGrey}`,
  flexDirection: "column",
}));

const Header = styled(Typography)(({ theme }) => ({
  color: theme.palette.custom.grey,
  fontWeight: 600,
}));

const Sub = styled(Typography)(({ theme }) => ({
  color: theme.palette.custom.grey,
  fontWeight: 400,
  marginBottom: "1rem",
}));

const ChartImg = styled("img")({
  width: "100%",
  height: "auto",
  borderRadius: "0.5rem",
  marginTop: "0.5rem",
});
