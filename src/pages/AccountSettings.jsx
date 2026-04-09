import { useLocation } from "react-router-dom";
import userImg from "../assets/img/Photo.jpeg";
import { Card } from "../components";

export const AccountSettings = () => {
    const { state } = useLocation();
    const bio = "Faizan Khan, A Motivated Final Year Student And Aspiring React Developer, Skilled In Modern Web Development, Focused On Building Interactive And Responsive Applications While Continuously Learning And Growing In A Professional Environment.";

    return (
        <div className="h-full flex flex-col">
            <h6 className="text-[18px] bg-white shadow-[0_3px_6px_#00000007] h-[68px] px-[15px] pt-[27px] pb-[19px]">Account Settings</h6>
            <Card picture={userImg} name={state?.name ?? "Marry Doe"} email={state?.email ?? "Marry@Gmail.Com"} bio={bio} />
        </div>
    );
}
