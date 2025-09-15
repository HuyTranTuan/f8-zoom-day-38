import { HashRouter, Routes, Route } from "react-router-dom";
import DefaultLayout from "../../layouts/DefaultLayout";
import Home from "../../pages/Home";
import Profile from "../../pages/Profile";
import ModalDemo from "../../pages/ModalDemo";
import ScrollDemo from "../../pages/ScrollDemo";

export default function AppRoutes() {
    return (
        <HashRouter>
            <Routes>
                <Route path="" element={<DefaultLayout />}>
                    <Route index element={<Home />}></Route>
                    <Route path="profile" element={<Profile />}></Route>
                    <Route path="modal-demo" element={<ModalDemo />}></Route>
                    <Route path="scroll-demo" element={<ScrollDemo />}></Route>
                </Route>
            </Routes>
        </HashRouter>
    )
}