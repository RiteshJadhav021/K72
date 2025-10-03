import { Link } from "react-router-dom";

export const HomeBottomText = () => {
    return (
        <>
            <div className="font-[font1] flex items-center justify-center gap-2  ">
                <Link to={'/projects'}  className="inline-block text-[6vw] border-4 border-white uppercase px-10 pb-0 pt-3 mb-1 rounded-full leading-[7vw] hover:text-[#D3FD50] link_box">Projects</Link>
                <Link to={'/agence'}  className="inline-block text-[6vw] border-4 border-white uppercase px-10 pt-3 mb-1 rounded-full leading-[7vw] hover:text-[#D3FD50] link_box">Agence</Link>
   

            </div>

            

        </>
    );

}