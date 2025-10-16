import { Badge } from "@chakra-ui/react";
import AppLayout from "./components/Dashboard/Layout/AppLayout";
import 'rsuite/dist/rsuite.min.css';
import { useEffect } from "react";
import ActivitiesList from "./components/ActivitiesList";
import { fetchActivities, fetchDailystate } from "./services/api";
import DailystateList from "./components/DailystateList";
import SignupForm from "./components/adminlogin/SignupForm";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import LoginForm from "./components/adminlogin/LoginForm";
import { DateProvider } from "./context/DateContext";

 
export default function App() {
 
 
 
      // Fetch daily state
  useEffect(() => {
    async function loadDailyState() {
      try {
        const data = await fetchDailystate();
        // setDailyState(data);
        console.log(data, "Daily State");
      } catch (err) {
        console.error(err);
      } finally {
        // setLoadingDaily(false);
      }
    }
    loadDailyState();
  }, []);
 
 
 
  // useEffect(()=>{
 
  //   async function getdata (){
  //     try{
  // const res = await fetch("http://localhost:5000/api/getdata")
  // const resjson = await res.json()
  //     console.log("hit use effect===",resjson)
  //   }catch(err){
  //       console.log(err,"error")
  //     }
  //   }
  //   getdata()
  // },[])
  return (
    // <AppLayout>
    //   <h2>Welcome! Sidebar should be visible.</h2>
    //   <Badge colorPalette={"green"}>Badge</Badge>
    // <h2>Welcome!</h2>
    //   <ActivitiesList />
    //   <DailystateList/>
    // </AppLayout>
    <DateProvider>
    <BrowserRouter>
      <Routes>
        {/* 👇 Each page gets its own route */}
        <Route path="/" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
        {/* <Route path="/dashboard" element={<Dashboard/>}/> */}
        <Route path="/applayout" element={<AppLayout/>}/>
      </Routes>
    </BrowserRouter>
 </DateProvider>
   
 
  );
}