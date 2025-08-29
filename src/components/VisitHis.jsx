import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Typography,
  OutlinedInput,
  InputLabel,
  InputAdornment,
  Tabs,
  Tab,
} from "@mui/material";
import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";

export default function NewPatientRegistration() {
  const [genderTab, setGenderTab] = useState(0);
  const handleGenderChange = (event, newValue) => {
    setGenderTab(newValue);
  };

  return (
    <Box
      sx={{
        bgcolor: "#f6f8fa",
        minHeight: "100vh",
        py: 2,
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          bgcolor: "#fff",
          p: 2,
          borderRadius: 1,
          boxShadow: "none",
          border: "1px solid #e6e8ec",
          maxHeight: "calc(100vh - 32px)",
          overflowY: "auto",
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1, fontSize: "1.25rem" }}>
          New Patient Registeration{" "}
          <Typography
            component="span"
            variant="body2"
            color="text.secondary"
            fontWeight="regular"
            sx={{ ml: 1 }}
          >
            (Step 1 of 3)
          </Typography>
        </Typography>

        {/* Patient Information */}
        <Typography
          variant="subtitle2"
          fontWeight={600}
          sx={{ color: "#26334d", mt: 2, mb: 1, fontSize: "0.9rem" }}
        >
          Patient Information
        </Typography>
        <Grid container spacing={1.5}>
          <Grid item xs={12} md={6}>
            <InputLabel
              htmlFor="patientId"
              sx={{ fontWeight: 500, fontSize: 13, color: "#344054", mb: 0.5 }}
            >
              Patient ID
            </InputLabel>
            <OutlinedInput
              id="patientId"
              value="P5123"
              inputProps={{ readOnly: true }}
              fullWidth
              size="small"
              sx={{ bgcolor: "#f3f4f6" }}
            />
          </Grid>
        </Grid>

        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="firstName" sx={{ fontWeight: 500, fontSize: 13 }}>
              First Name <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput id="firstName" value="Rajesh" fullWidth size="small" />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="lastName" sx={{ fontWeight: 500, fontSize: 13 }}>
              Last Name <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput id="lastName" value="Kumar" fullWidth size="small" />
          </Grid>
        </Grid>

        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="dob" sx={{ fontWeight: 500, fontSize: 13 }}>
              Date Of Birth <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput
              id="dob"
              value="27-May-2000"
              fullWidth
              size="small"
              endAdornment={
                <InputAdornment position="end">
                  <CalendarTodayOutlined color="action" fontSize="small" />
                </InputAdornment>
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <InputLabel sx={{ fontWeight: 500, fontSize: 13, mb: 0.5 }}>
              Sex <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <Box sx={{
              backgroundColor: "divider",
              borderBottom: 1,
              mb: 5
            }}>
              <Tabs
                value={genderTab}
                onChange={handleGenderChange}
                textColor="primary"


              >
                <Tab
                  label="Male"
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,

                    fontSize: 14,
                  }}
                />
                <Tab
                  label="Female"
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,

                    fontSize: 14,
                  }}
                />
                <Tab
                  label="Not to Answer"
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,

                    fontSize: 14,
                  }}
                />
              </Tabs>
            </Box>

          </Grid>
        </Grid>

        {/* Contact Info */}
        <Typography
          variant="subtitle2"
          fontWeight={600}
          sx={{ color: "#26334d", mt: 3, mb: 1, fontSize: "0.9rem" }}
        >
          Contact Info
        </Typography>
        <Grid container spacing={1.5}>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="mobile" sx={{ fontWeight: 500, fontSize: 13 }}>
              Mobile <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput id="mobile" value="9945676668" fullWidth size="small" />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="email" sx={{ fontWeight: 500, fontSize: 13 }}>
              email ID
            </InputLabel>
            <OutlinedInput id="email" value="raj_3344@gmail.com" fullWidth size="small" />
          </Grid>
        </Grid>
        <Box sx={{ mt: 1 }}>
          <InputLabel htmlFor="address" sx={{ fontWeight: 500, fontSize: 13 }}>
            Address
          </InputLabel>
          <OutlinedInput id="address" value="30/40, Josh street, 4th sector" fullWidth size="small" />
        </Box>
        <Box sx={{ mt: 1 }}>
          <InputLabel htmlFor="address2" sx={{ fontWeight: 500, fontSize: 13 }}>
            Address Line 2
          </InputLabel>
          <OutlinedInput id="address2" value="" fullWidth size="small" />
        </Box>
        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          <Grid item xs={12} md={4}>
            <InputLabel htmlFor="state" sx={{ fontWeight: 500, fontSize: 13 }}>
              State
            </InputLabel>
            <OutlinedInput id="state" value="karnataka" fullWidth size="small" />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputLabel htmlFor="city" sx={{ fontWeight: 500, fontSize: 13 }}>
              City
            </InputLabel>
            <OutlinedInput id="city" value="bangalore" fullWidth size="small" />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputLabel htmlFor="pincode" sx={{ fontWeight: 500, fontSize: 13 }}>
              Pin code
            </InputLabel>
            <OutlinedInput id="pincode" value="600011" fullWidth size="small" />
          </Grid>
        </Grid>

        {/* Body Measurements */}
        <Typography
          variant="subtitle2"
          fontWeight={600}
          sx={{ color: "#26334d", mt: 3, mb: 1, fontSize: "0.9rem" }}
        >
          Contact Info
        </Typography>
        <Grid container spacing={1.5}>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="height" sx={{ fontWeight: 500, fontSize: 13 }}>
              Height(cm) <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput id="height" value="172" fullWidth size="small" />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel htmlFor="weight" sx={{ fontWeight: 500, fontSize: 13 }}>
              Weight(kg) <Box component="span" sx={{ color: "error.main" }}>*</Box>
            </InputLabel>
            <OutlinedInput id="weight" value="69" fullWidth size="small" />
          </Grid>
        </Grid>

        {/* Actions */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button
            variant="outlined"
            sx={{
              minWidth: 100,
              textTransform: "none",
              color: "#344054",
              borderColor: "#d1d5db",
              bgcolor: "#fff",
              borderRadius: 2,
              fontWeight: 500,
              px: 3,
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{
              minWidth: 140,
              textTransform: "none",
              color: "#fff",
              bgcolor: "#13316c",
              borderRadius: 2,
              fontWeight: 500,
              px: 3,
              ml: 2,
              "&:hover": { bgcolor: "#2156f4" },
            }}
          >
            Save &amp; Continue
          </Button>
        </Box>
      </Container>
    </Box>
  );
}