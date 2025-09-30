import { Route, Routes } from "react-router-dom";
import Header from "../../components/header";
import Contact from "./contact";
import Gallery from "./gallery";
import Items from "./items";
import Home from "./home";
import ErrorNotFound from "./error";
import ProductOverview from "./productOverview";
import { Footer } from "../../components/footer";
import UserProfile from "./userProfile";
import Booking from "./booking";

export default function HomePage(){
    return(
        <>
            <Header/>
            <main className="w-full bg-primary min-h-[calc(100vh-72px)] md:min-h-[calc(100vh-80px)]">
                <Routes path="/*">
                    <Route path="/contact" element = {<Contact/>}/>
                    <Route path="/gallery" element = {<Gallery/>}/>
                    <Route path="/items" element = {<Items/>}/>
                    <Route path="/" element = {<Home/>}/>
                    <Route path="/userPage" element = {<UserProfile/>}/>
                    <Route path="/product/:key" element = {<ProductOverview/>}/>
                    <Route path="/booking/:vehicleId?" element = {<Booking/>}/>
                    <Route path="/*" element = {<ErrorNotFound/>}/>
                </Routes>
                <Footer/>
            </main>
        </>
    )
}