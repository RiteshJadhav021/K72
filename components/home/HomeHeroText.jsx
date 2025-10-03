import { Video } from "./Video";
export const HomeHeroText = () => {
    return (
        
            <div className="font-[font1] text-center pt-2">
                <div className="text-[9.5vw] justify-center flex items-center uppercase leading-[9vw]" > L'étincelle </div>
                <div className="text-[9.5vw] justify-center flex items-start  uppercase leading-[9vw]"> qui
                    <div className="h-[8vw] w-[16vw] rounded-full overflow-hidden ">
                        <Video />
                    </div>
                génère</div>
                <div className="text-[9.5vw] justify-center flex items-center uppercase leading-[9vw]">  la créativité </div>
            </div>

        
    );
}