import FlightIcon from '@mui/icons-material/Flight';
import HotelIcon from '@mui/icons-material/Hotel';
import LuggageIcon from '@mui/icons-material/Luggage';
import VisaIcon from '@mui/icons-material/DocumentScanner';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SummarizeIcon from '@mui/icons-material/Summarize';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import SettingsIcon from '@mui/icons-material/Settings';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import TableChartIcon from '@mui/icons-material/TableChart';




export const getMenuItems = (user,loading) => {

    console.log("user",user);
    
   


      return [

    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin' },
    { text: 'Appointment', icon: <TableChartIcon />, path: '/admin/appointment' },
    { text: 'New Patient', icon: <TableChartIcon />, path: '/admin/newpatient' },
     { text: 'Registered Patient', icon: <ManageAccountsIcon />, path: '/admin/regpatient' },
     { text: 'Visitor History', icon: <ManageAccountsIcon />, path: '/admin/visitorhistory' },
    { text: 'Report', icon: <ManageAccountsIcon />, path: '/admin/report' },
      ];
    

  };