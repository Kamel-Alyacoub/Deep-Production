import {loading} from "../assets";
const Loading = ({className}) => {
    return (
        <div className={`flex items-center h-[3.5rem] px-6 bg-n-8/80 rounded-[1.7rem] ${className || ""} text-base text-color-1`}>
            <img className="w-15 h-15 mr-4" src={loading} alt="Loading"/> The Drone Is Ready To Take Off!
        </div>
    );
}

export default Loading;