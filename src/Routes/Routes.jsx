import { createBrowserRouter } from "react-router";
import PrivateRoutes from "./PrivateRouter";
import Login from "../Login/Login";
import RoutLayout from "../Layout/RoutLayout";
import Register from "../Register/Register";
import InboxLayout from "../Chatbot/InboxLayout";
import Navbar from "../Chatbot/Navbar/Navbar";
import Chating from "../Chatbot/chating/Chating";
import Home from "../Sosial Sec/Home/Home";
import Friends from "../Sosial Sec/Friends/Friends";
import DirectChat from "../Chatbot/DirectChat/DirectChat";
import StudyBot from "../AiChatbot/AiChatbot";
import DashLayout from "../Dashbord/Admin/DashLayout";
import UserRequiest from "../Dashbord/Admin/userRequiest/UserRes";
import GroupLayout from "../Groups/GroupeLayout";
import GroupHome from "../Groups/home/Home";
import Dashbord from "../Dashbord/Dashbord";
import UserData from "../Dashbord/Admin/userRequiest/Viewuser/UserData";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RoutLayout></RoutLayout>,
        children: [ {
            index: true,
            element: <Home></Home>
        },
        {
            path: "/login",
            element: <Login></Login>
        },
        {
            path: "/register",
            element: <Register></Register>
        },
        {
            path: "/friends",
            element: <PrivateRoutes>
                <Friends></Friends>
            </PrivateRoutes>
        },
        ]
    },

    {
        path: "/inbox",
        element: <PrivateRoutes>
            <InboxLayout></InboxLayout>
        </PrivateRoutes>,
        children: [

            {
                path: "navbar",
                element: <PrivateRoutes>
                    <Navbar></Navbar>
                </PrivateRoutes>
            },
            {
                path: "chating/:groupId",
                element: <PrivateRoutes>
                    <Chating></Chating>
                </PrivateRoutes>
            },
            {
                path: "directChat/:chatId",
                element: <PrivateRoutes>
                    <DirectChat></DirectChat>
                </PrivateRoutes>
            },
            {
                path: "aiChatbot",
                element: <StudyBot></StudyBot>
            }
        ]
    },
     {
        path: "/dashbord",
        element: <PrivateRoutes>
            <DashLayout></DashLayout>
        </PrivateRoutes>,
        children: [
            {
                index : true,
                element : <PrivateRoutes>
                    <Dashbord></Dashbord>
                </PrivateRoutes>
            },
            {
                path: "/dashbord/userRequiest",
                element: <PrivateRoutes>
                    <UserRequiest></UserRequiest>
                </PrivateRoutes>
            },
            {
                path: "/dashbord/viewUser",
                element: <PrivateRoutes>
                   <UserData></UserData>
                </PrivateRoutes>
            }
        ]
    },
    {
        path: "groupes",
        element: <PrivateRoutes>
            <GroupLayout></GroupLayout>
        </PrivateRoutes>,
        children: [
            {
                index: true,
                element: <GroupHome></GroupHome>
            }
        ]
    }
]);