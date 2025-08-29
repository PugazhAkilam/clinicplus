import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Divider,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Checkbox,
  IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const visitHistory = [
  {
    date: "10-Feb-2024",
    photo:
      "https://randomuser.me/api/portraits/women/65.jpg",
    bp: "120/80",
    pulse: "72",
    notes: "Regular checkup",
  },
  {
    date: "15-Jan-2024",
    photo:
      "https://randomuser.me/api/portraits/women/44.jpg",
    bp: "118/78",
    pulse: "68",
    notes: "Fever",
  },
];

export default function AppointmentReviewStep3() {
    const navigate = useNavigate();
  return (
    <Box
      sx={{
        bgcolor: "#f8fafd",
        minHeight: "100vh",
        fontFamily: "Roboto, sans-serif",
        py: { xs: 2, md: 6 },
        px: { xs: 1, md: 6 },
      }}
    >
      <Card sx={{ maxWidth: 1000, mx: "auto", borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 1, md: 4 } }}>
          {/* Header */}
          <Typography variant="h5" fontWeight="bold">
            Appointment
          </Typography>
          <Typography fontWeight={600} mt={0.5}>
            Add an appointment{" "}
            <Typography component="span" variant="body2" color="text.secondary">
              (Step 3 of 3)
            </Typography>
          </Typography>
          <Typography color="text.secondary" mt={1} mb={2}>
            Rakshita | Mob: 9994403456 | Age: 35 | Doc: Ram | App: 25-Sep - 10:00 Am
          </Typography>
          <Divider sx={{ my: 2 }} />

          {/* Patient/Appointment Details */}
          <Grid container spacing={2} mb={1}>
            <Grid item xs={12} sm={6}>
              <Typography fontWeight="600" mb={1}>
                Patient Details
              </Typography>
              <Typography><b>Name:</b> Rakshita</Typography>
              <Typography><b>Age:</b> 35</Typography>
              <Typography><b>Sex:</b> Female</Typography>
              <Typography><b>Weight:</b> 65 kg</Typography>
              <Typography><b>Height:</b> 160 cm</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography fontWeight="600" mb={1}>
                Appointment Details
              </Typography>
              <Typography><b>Doctor:</b> Dr.Ram</Typography>
              <Typography>
                <b>Date:</b> 25-Sep-2025
              </Typography>
              <Typography>
                <b>Time:</b> 10:00 AM
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my: 2 }} />

          {/* Patient Vital Info */}
          <Typography fontWeight="600" mb={2}>
            Patient Vital Info{" "}
            <Typography component="span" fontSize={13} color="text.secondary">
              (updated on 28-Jul-2025)
            </Typography>
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6} sm={3}>
              <Box display="flex" alignItems="center" mb={0.5}>
                <ShowChartIcon color="primary" fontSize="small" />
                <Typography fontWeight={600} pl={1} fontSize={15}>
                  Blood Pressure
                </Typography>
              </Box>
              <Typography variant="h6" color="primary.main" fontWeight={700}>
                120/80 <Typography variant="caption" color="text.secondary">mmHg</Typography>
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box display="flex" alignItems="center" mb={0.5}>
                <FavoriteBorderIcon color="primary" fontSize="small" />
                <Typography fontWeight={600} pl={1} fontSize={15}>
                  Pulse
                </Typography>
              </Box>
              <Typography variant="h6" sx={{ color: "#2466d2" }} fontWeight={700}>
                72 <Typography variant="caption" color="text.secondary">BPM</Typography>
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box display="flex" alignItems="center" mb={0.5}>
                <PeopleAltOutlinedIcon color="primary" fontSize="small" />
                <Typography fontWeight={600} pl={1} fontSize={15}>
                  Respiratory rate
                </Typography>
              </Box>
              <Typography variant="h6" sx={{ color: "#2466d2" }} fontWeight={700}>
                18 <Typography variant="caption" color="text.secondary">Per min</Typography>
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box display="flex" alignItems="center" mb={0.5}>
                <PersonOutlineIcon color="primary" fontSize="small" />
                <Typography fontWeight={600} pl={1} fontSize={15}>
                  Stress Level
                </Typography>
              </Box>
              <Typography
                fontWeight={700}
                color="primary"
                sx={{ bgcolor: "#f7fafc", px: 1, borderRadius: 1 }}
              >
                Moderate
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ mb: 2 }} />

          {/* Visit History Table */}
          <Typography fontWeight="600" mb={1}>
            Visit History
          </Typography>
          <Box sx={{ borderRadius: 2, overflow: "auto" }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ bgcolor: "#f9fafd" }}>
                <TableRow>
                  <TableCell padding="checkbox"></TableCell>
                  <TableCell>Visit Date</TableCell>
                  <TableCell>Photo</TableCell>
                  <TableCell>BP Reading</TableCell>
                  <TableCell>Pulse</TableCell>
                  <TableCell>Notes</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visitHistory.map((row, idx) => (
                  <TableRow key={row.date}>
                    <TableCell padding="checkbox">
                      <Checkbox color="primary" checked={idx === 0} />
                    </TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>
                      <Avatar src={row.photo} />
                    </TableCell>
                    <TableCell>{row.bp}</TableCell>
                    <TableCell>{row.pulse}</TableCell>
                    <TableCell>{row.notes}</TableCell>
                    <TableCell align="center">
                      <IconButton color="primary" size="small">
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                      <IconButton color="error" size="small">
                        <DeleteIcon fontSize="inherit" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
          {/* Action Buttons */}
          <Box
            mt={3}
            display="flex"
            justifyContent="flex-end"
            gap={2}
          >
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained" onClick={() => navigate('/admin/appointment')} >Save &amp; Continue</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
