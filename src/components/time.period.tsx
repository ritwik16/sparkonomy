import { Box, Card, Typography, Button, styled } from "@mui/material";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined"; // premium crown icon
import { TimePeriod } from "../types";
import { theme } from "../theme/theme.d";

interface TimePeriodSectionProps {
  periods: TimePeriod[];
  onPeriodSelect: (period: TimePeriod) => void;
}

export default function TimePeriodSection({ periods, onPeriodSelect }: TimePeriodSectionProps) {
  return (
    <Box>
      <StyledCard>
        <Header>
          <Label variant="subtitle2">Time Period</Label>
          <DateRange variant="body2">dd/mm/yyyy - dd/mm/yyyy</DateRange>
        </Header>

        <ButtonsContainer>
          {periods.map((period) => (
            <StyledButton
              key={period.value}
              className={period.active ? "active" : ""}
              onClick={() => onPeriodSelect(period)}
              endIcon={
                period.premium ? (
                  <WorkspacePremiumOutlinedIcon sx={{ fontSize: "1rem" }} />
                ) : undefined
              }
            >
              {period.label}
            </StyledButton>
          ))}

          <StyledButton startIcon={<CalendarTodayOutlinedIcon sx={{ fontSize: "1rem" }} />}>
            Custom
          </StyledButton>
        </ButtonsContainer>
      </StyledCard>
    </Box>
  );
}


const StyledCard = styled(Card)({
  borderRadius: "1rem",
  padding: "1.25rem", 
  border: `0.125rem solid ${theme.palette.custom.lightGrey}`,
});

const Header = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "1rem", 
});

const Label = styled(Typography)({
  color: theme.palette.custom.grey,
  fontWeight: 500,
  fontSize: "0.875rem", 
});

const DateRange = styled(Typography)({
  color: theme.palette.custom.grey,
  fontSize: "0.875rem", 
});

const ButtonsContainer = styled(Box)({
  display: "flex",
  gap: "0.5rem", 
  flexWrap: "wrap",
});

const StyledButton = styled(Button)({
  padding: "0.5rem 1rem", 
  border: `0.063rem solid ${theme.palette.custom.lightGrey}`,
  borderRadius: "1.25rem", 
  background: theme.palette.custom.white,
  color: theme.palette.custom.grey,
  fontSize: "0.875rem",
  fontWeight: 500,
  textTransform: "none",
  display: "flex",
  alignItems: "center",
  gap: "0.25rem", 
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: theme.palette.custom.purple,
    background: theme.palette.custom.white,
  },
  "&.active": {
    background: theme.palette.custom.purple,
    color: theme.palette.custom.white,
    borderColor: theme.palette.custom.purple,
  },
})