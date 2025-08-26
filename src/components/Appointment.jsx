import React from "react";
import {
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  Typography,
  Stack,
  IconButton,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

 function Appointment() {
  return (
    <Box
      sx={{
        bgcolor: "#f8fafc",
      
        fontFamily: "'Roboto', sans-serif",
  
        p: 3,
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "white",
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        {/* Header */}
        <Box borderBottom={1} borderColor="grey.200" pb={3} mb={3}>
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            Appointment
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Add an appointment{" "}
            <Box component="span" fontWeight="600">
              (Step 2 of 3)
            </Box>
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Rakshita | Mob: 9994403456 | Age: 35 | Doc: Ram | App: 25-Sep - 10:00
            Am
          </Typography>
        </Box>

        {/* Main Content */}
        <Box>
          <Typography variant="h6" fontWeight="600" mb={2}>
            Patient Vital Update
          </Typography>
          <Stack direction="row" spacing={2} mb={4}>
            <Button
              variant="contained"
              color="primary"
              sx={{ bgcolor: "blue.100", color: "blue.700", textTransform: "none" }}
            >
              Capture Now
            </Button>
            <Button
              variant="outlined"
              sx={{
                bgcolor: "grey.100",
                color: "grey.700",
                textTransform: "none",
                borderColor: "grey.300",
                "&:hover": { bgcolor: "grey.200" },
              }}
            >
              Capture Later
            </Button>
          </Stack>

          <Grid container spacing={4}>
            {/* How to take assessment */}
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                How to take assessment
              </Typography>
              <Box component="ol" sx={{ pl: 3, color: "text.secondary", fontSize: 14 }}>
                <li>Ensure good lighting for clear visibility.</li>
                <li>Position your device's camera so it's level with your eyes.</li>
                <li>Avoid talking or moving your head.</li>
              </Box>
              <Typography variant="body2" color="text.secondary" mt={3}>
                Click <b>START</b> to take a 30 seconds face scan and get insights into
                your health.
              </Typography>
            </Grid>

            {/* Camera/Scan Panel */}
            <Grid item xs={12} md={4} sx={{ textAlign: "center" }}>
              <Box
                sx={{
                  position: "relative",
                  maxWidth: 360,
                  mx: "auto",
                  bgcolor: "grey.100",
                  borderRadius: 2,
                  p: 2,
                }}
              >
                {/* Red border corners */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    borderTop: "4px solid red",
                    borderLeft: "4px solid red",
                    width: 64,
                    height: 64,
                    borderTopLeftRadius: 16,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    borderTop: "4px solid red",
                    borderRight: "4px solid red",
                    width: 64,
                    height: 64,
                    borderTopRightRadius: 16,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    borderBottom: "4px solid red",
                    borderLeft: "4px solid red",
                    width: 64,
                    height: 64,
                    borderBottomLeftRadius: 16,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    right: 16,
                    borderBottom: "4px solid red",
                    borderRight: "4px solid red",
                    width: 64,
                    height: 64,
                    borderBottomRightRadius: 16,
                  }}
                />

                <Box
                  sx={{
                    height: 384,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // background: "#ececec",
                  }}
                >
                  {/* Placeholder for camera feed */}
                </Box>

                <Box
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    right: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    px: 2,
                  }}
                >
                  <InfoOutlinedIcon fontSize="medium" color="disabled" />
                  <Button variant="contained" size="small">
                    Scan
                  </Button>
                  <CameraAltIcon fontSize="medium" color="disabled" />
                </Box>
              </Box>

              <Box
                sx={{
                  mt: 2,
                  maxWidth: 360,
                  mx: "auto",
                  border: 1,
                  borderColor: "grey.300",
                  borderRadius: 2,
                  bgcolor: "background.paper",
                }}
              >
                <Box sx={{ display: "flex" }}>
                  <Box
                    sx={{
                      width: "50%",
                      p: 2,
                      borderRight: 1,
                      borderColor: "grey.300",
                      textAlign: "center",
                      bgcolor: "grey.100",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Pulse
                    </Typography>
                  </Box>
                  <Box sx={{ width: "50%", p: 2, textAlign: "center" }}>
                    <Typography variant="body2" color="text.secondary">
                      Blood Pressure
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 3, textAlign: "center", color: "text.disabled", fontSize: 14 }}>
                  Position your face in front of the camera
                </Box>
              </Box>
            </Grid>

            {/* Patient Vital Info */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={1}
                sx={{ p: 3, borderRadius: 2, border: 1, borderColor: "grey.300" }}
              >
                <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                  Patient Vital Info
                </Typography>
                <Typography variant="caption" color="text.secondary" mb={3}>
                  (Updated on 25-Jul-2025)
                </Typography>
                <Stack spacing={3}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <ShowChartIcon color="primary" />
                    <Typography variant="body2" fontWeight="500" color="text.primary">
                      Blood Pressure
                    </Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <FavoriteBorderIcon color="primary" />
                    <Typography variant="body2" fontWeight="500" color="text.primary">
                      Pulse
                    </Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <PeopleOutlineIcon color="primary" />
                    <Typography variant="body2" fontWeight="500" color="text.primary">
                      Respiratory rate
                    </Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <PersonOutlineIcon color="primary" />
                    <Typography variant="body2" fontWeight="500" color="text.primary">
                      Stress Level
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: 1,
            borderColor: "grey.200",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            variant="outlined"
            sx={{ textTransform: "none", color: "text.primary" }}
          >
            Back
          </Button>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              sx={{ textTransform: "none", color: "text.primary" }}
            >
              Cancel
            </Button>
            <Button variant="contained" color="primary" sx={{ textTransform: "none" }}>
              Skip &amp; Continue
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Appointment;