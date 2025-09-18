import { HashRouter, Routes, Route } from "react-router-dom";
import DefaultLayout from "../../layouts/DefaultLayout";
import Home from "../../pages/Home";
import Profile from "../../pages/Profile";
import ModalDemo from "../../pages/ModalDemo";
import ScrollDemo from "../../pages/ScrollDemo";
import PerformanceDemo from "../../pages/PerformanceDemo";
import FocusDemo from "../../pages/FocusDemo";
import HOCDemo from "../../pages/HOCDemo";
import RenderPropsDemo from "../../pages/RenderPropsDemo";
import CustomHooksDemo from "../../pages/CustomHooksDemo";

export default function AppRoutes() {
    return (
        <HashRouter>
            <Routes>
                <Route path="" element={<DefaultLayout />}>
                    <Route index element={<Home />}></Route>
                    <Route path="profile" element={<Profile />}></Route>
                    <Route path="modal-demo" element={<ModalDemo />}></Route>
                    <Route path="scroll-demo" element={<ScrollDemo />}></Route>
                    <Route path="performance-demo" element={<PerformanceDemo />}></Route>
                    <Route path="focus-demo" element={<FocusDemo />}></Route>
                    <Route path="hoc-demo" element={<HOCDemo />}></Route>
                    <Route path="render-props-demo" element={<RenderPropsDemo />}></Route>
                    <Route path="custom-hooks-demo" element={<CustomHooksDemo />}></Route>
                </Route>
            </Routes>
        </HashRouter>
    )
}