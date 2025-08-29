

import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Popover,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CloseIcon from "@mui/icons-material/Close";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { useNavigate } from "react-router-dom";

const dummyAppointments = [
  {
    id: "P001",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    phone: "9994403456",
    name: "Rakshita",
    age: 35,
    doctor: "Ram",
    date: new Date(2025, 8, 25),
    bp: "118/77",
    bmi: 22.1,
  },
  {
    id: "P002",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    phone: "9876543210",
    name: "Amit",
    age: 28,
    doctor: "Sita",
    date: new Date(2025, 8, 26),
    bp: "120/80",
    bmi: 24.3,
  },
  {
    id: "P003",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    phone: "9988776655",
    name: "Nina",
    age: 40,
    doctor: "Radha",
    date: new Date(2025, 8, 25),
    bp: "130/85",
    bmi: 25.7,
  },
  {
    id: "P004",
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    phone: "9911223344",
    name: "Karan",
    age: 50,
    doctor: "Ram",
    date: new Date(2025, 8, 27),
    bp: "125/78",
    bmi: 27.2,
  },
  {
    id: "P005",
    photo: "https://randomuser.me/api/portraits/women/23.jpg",
    phone: "9994403456",
    name: "Rakshita",
    age: 35,
    doctor: "Ram",
    date: new Date(2025, 8, 25),
    bp: "110/70",
    bmi: 21.0,
  },
  {
    id: "P006",
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    phone: "9990001112",
    name: "Raj",
    age: 29,
    doctor: "Sita",
    date: new Date(2025, 8, 26),
    bp: "115/75",
    bmi: 23.5,
  },
  {
    id: "P007",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    phone: "9876501234",
    name: "Maya",
    age: 43,
    doctor: "Radha",
    date: new Date(2025, 8, 27),
    bp: "130/82",
    bmi: 26.1,
  },
  {
    id: "P008",
    photo: "https://randomuser.me/api/portraits/men/54.jpg",
    phone: "9988112233",
    name: "Suresh",
    age: 37,
    doctor: "Ram",
    date: new Date(2025, 8, 25),
    bp: "120/76",
    bmi: 24.7,
  },
  {
    id: "P009",
    photo: "https://randomuser.me/api/portraits/women/72.jpg",
    phone: "9844225566",
    name: "Leena",
    age: 33,
    doctor: "Sita",
    date: new Date(2025, 8, 26),
    bp: "118/74",
    bmi: 22.4,
  },
  {
    id: "P010",
    photo: "https://randomuser.me/api/portraits/men/41.jpg",
    phone: "9900123456",
    name: "Arjun",
    age: 31,
    doctor: "Radha",
    date: new Date(2025, 8, 27),
    bp: "122/79",
    bmi: 24.0,
  },
];

const Appointment = () => {
  const [searchPhone, setSearchPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const handleDateClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const filteredAppointments = useMemo(() => {
    return dummyAppointments.filter((app) => {
      const phoneMatch = app.phone.includes(searchPhone);
      const dateMatch = selectedDate
        ? app.date.toDateString() === selectedDate.toDateString()
        : true;
      return phoneMatch && dateMatch;
    });
  }, [searchPhone, selectedDate]);

  const open = Boolean(anchorEl);
  const id = open ? "calendar-popover" : undefined;

  return (
    <Box sx={{ bgcolor: "#f3f4f6", minHeight: "100vh", fontFamily: "Roboto, sans-serif", py: 8, px: 2 }}>
      <Typography variant="h5" fontWeight="bold" mb={3} color="text.primary">
        Appointment
      </Typography>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h6" fontWeight={600} color="text.secondary">
          Patients List
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#1e3a8a",
            "&:hover": { bgcolor: "#1e40af" },
            textTransform: "none",
            borderRadius: 2,
            px: 2,
            py: 1,
          }}
          onClick={() =>  navigate('/admin/appointment-step1')}
        >
          New Patient
        </Button>
      </Box>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4} flexWrap="wrap" gap={2}>
        <TextField
          variant="outlined"
          placeholder="Search Phone number"
          size="small"
          sx={{ width: { xs: "100%", sm: "33%" } }}
          value={searchPhone}
          onChange={(e) => setSearchPhone(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="outlined"
          sx={{
            borderColor: "#d1d5db",
            borderRadius: 2,
            textTransform: "none",
            color: "text.primary",
            px: 2,
            py: 1,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            width: { xs: "100%", sm: "auto" },
          }}
          aria-describedby={id}
          onClick={handleDateClick}
        >
          <CalendarTodayIcon sx={{ color: "text.secondary" }} />
          {selectedDate ? selectedDate.toLocaleDateString() : "Today's Appointment"}
          <ArrowDropDownIcon sx={{ color: "text.secondary" }} />
        </Button>

        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <StaticDatePicker
              displayStaticWrapperAs="desktop"
              openTo="day"
              value={selectedDate}
              onChange={(newDate) => {
                setSelectedDate(newDate);
                handleClose();
              }}
              maxDate={new Date()}
              renderInput={(params) => <TextField {...params} />}
            />
          </LocalizationProvider>
        </Popover>
      </Box>

      <TableContainer sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: "#f9fafb" }}>
            <TableRow>
              {[
                "Patient ID",
                "Photo",
                "Phone number",
                "Name",
                "Age",
                "Doctor",
                "Date",
                "BP",
                "BMI",
                "Actions",
              ].map((headCell) => (
                <TableCell
                  key={headCell}
                  sx={{ fontWeight: "medium", color: "text.secondary", p: 2, fontSize: 14 }}
                >
                  {headCell}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAppointments.map((app) => (
              <TableRow hover key={app.id}>
                <TableCell sx={{ color: "#2563eb", fontWeight: "medium", p: 2, fontSize: 14 }}>
                  {app.id}
                </TableCell>
                <TableCell sx={{ p: 2 }}>
                  <Avatar alt={app.name} src={app.photo} sx={{ width: 40, height: 40 }} />
                </TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.phone}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.name}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.age}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.doctor}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.date.toLocaleDateString()}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.bp}</TableCell>
                <TableCell sx={{ p: 2, fontSize: 14, color: "text.secondary" }}>{app.bmi}</TableCell>
                <TableCell sx={{ p: 2 }}>
                  <IconButton color="primary" aria-label="appointment">
                    <EventAvailableIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filteredAppointments.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ p: 3, color: "text.secondary" }}>
                  No appointments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Appointment;
