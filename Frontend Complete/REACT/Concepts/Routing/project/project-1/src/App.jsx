import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Home from "./Components/Home"
import About from "./Components/About";
import Contact from "./Components/Contact";
import Navbar from "./Components/Navbar";
import ContactNayan from "./Components/ContactNayan";
import ContactAditya from "./Components/ContactAditya";
import NotFound from "./NotFound";
import ParamComp from "./Components/ParamComp";


const router=createBrowserRouter([
    {
        path:"/",
        element:
            <div>
                <Navbar/>
                <Home/>
             </div>
    },

     {
        path:"/about",
         element:
            <div>
                <Navbar/>
                <About/>
             </div>
    },

     {
        path:"/contact",
         element:
            <div>
                <Navbar/>
                <Contact/>
             </div>,
        children:[
            {
                path:"Nayan",
                element:<ContactNayan/>
            },

            {
                path:"Aditya",
                element:<ContactAditya/>
            }
        ]
    },


    {
        path:"*",
        element:
            <div>
                <NotFound/>
            </div>
    },

    {
        path:"/student/:id",
        element:
            <div>
                <Navbar/>
                <ParamComp/>
            </div>
        
    }


])


function App(){
   return(
    <div>
         <RouterProvider router={router}/>
    </div>
   )
}

export default App;
